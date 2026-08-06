import sys
import time
import json
import pandas as pd
from pathlib import Path

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import FALKORDB_CONFIG, NODES_CSV, EDGES_CSV, RESULTS_DIR, PROCESSED_DATA_DIR, BATCH_SIZE

def load_kuzu():
    """Loads dataset into Kùzu embedded in-process Cypher graph database."""
    print("==================================================")
    print("Loading Dataset into Kùzu (Embedded Cypher DB)")
    print("==================================================")
    import kuzu
    
    kuzu_db_path = PROCESSED_DATA_DIR / "kuzu_db"
    if kuzu_db_path.exists():
        import shutil
        try:
            shutil.rmtree(kuzu_db_path)
        except Exception:
            pass
            
    db = kuzu.Database(str(kuzu_db_path))
    conn = kuzu.Connection(db)
    
    start_wall_clock = time.time()
    
    # Create Schema
    conn.execute("CREATE NODE TABLE Person(id INT64, name STRING, age INT64, city STRING, creation_time INT64, PRIMARY KEY (id))")
    conn.execute("CREATE REL TABLE KNOWS(FROM Person TO Person, weight DOUBLE, timestamp INT64)")
    
    # Fast Copy Load from CSV
    nodes_start = time.time()
    nodes_csv_clean = str(NODES_CSV).replace("\\", "/")
    edges_csv_clean = str(EDGES_CSV).replace("\\", "/")
    
    print(f"Loading nodes via COPY FROM '{nodes_csv_clean}'...")
    conn.execute(f"COPY Person FROM '{nodes_csv_clean}' (HEADER=true)")
    nodes_time = time.time() - nodes_start
    
    print(f"Loading relationships via COPY FROM '{edges_csv_clean}'...")
    edges_start = time.time()
    conn.execute(f"COPY KNOWS FROM '{edges_csv_clean}' (HEADER=true)")
    edges_time = time.time() - edges_start
    
    total_load_time = time.time() - start_wall_clock
    
    df_nodes = pd.read_csv(NODES_CSV)
    df_edges = pd.read_csv(EDGES_CSV)
    total_nodes = len(df_nodes)
    total_edges = len(df_edges)
    edges_per_sec = total_edges / edges_time if edges_time > 0 else 0
    
    print(f"Kùzu loading finished in {total_load_time:.2f} seconds ({edges_per_sec:.2f} edges/sec).")
    
    result = {
        "database": "KuzuDB",
        "nodes": total_nodes,
        "relationships": total_edges,
        "nodes_load_time_sec": round(nodes_time, 2),
        "edges_load_time_sec": round(edges_time, 2),
        "total_wall_clock_load_time_sec": round(total_load_time, 2),
        "throughput_edges_per_sec": round(edges_per_sec, 2),
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
    }
    save_loading_result(result)
    return result

def load_falkordb(batch_size=BATCH_SIZE):
    print("==================================================")
    print("Loading Dataset into FalkorDB")
    print("==================================================")
    
    host = FALKORDB_CONFIG["host"]
    port = FALKORDB_CONFIG["port"]
    password = FALKORDB_CONFIG["password"]
    
    try:
        from falkordb import FalkorDB
        driver = FalkorDB(host=host, port=port, password=password if password else None)
        g = driver.select_graph("benchmark_graph")
        print("Connected to FalkorDB successfully!")
    except Exception as e:
        print(f"Warning: Could not connect to FalkorDB instance at {host}:{port}: {e}")
        print("Falling back to Kùzu embedded Cypher DB loader...")
        return load_kuzu()

    df_nodes = pd.read_csv(NODES_CSV)
    df_edges = pd.read_csv(EDGES_CSV)
    total_nodes = len(df_nodes)
    total_edges = len(df_edges)

    start_wall_clock = time.time()
    try:
        g.delete()
    except Exception:
        pass

    # Create Index
    try:
        g.query("CREATE INDEX FOR (p:Person) ON (p.id)")
    except Exception:
        pass

    nodes_start = time.time()
    node_records = df_nodes.to_dict("records")
    for i in range(0, total_nodes, batch_size):
        batch = node_records[i : i + batch_size]
        query = """
        UNWIND $batch AS row
        CREATE (p:Person {
            id: toInteger(row.node_id),
            name: toString(row.name),
            age: toInteger(row.age),
            city: toString(row.city),
            creation_time: toInteger(row.creation_time)
        })
        """
        g.query(query, {'batch': batch})
    nodes_time = time.time() - nodes_start

    edges_start = time.time()
    edge_records = df_edges.to_dict("records")
    for i in range(0, total_edges, batch_size):
        batch = edge_records[i : i + batch_size]
        query = """
        UNWIND $batch AS row
        MATCH (a:Person {id: toInteger(row.source)})
        MATCH (b:Person {id: toInteger(row.target)})
        CREATE (a)-[r:KNOWS {weight: toFloat(row.weight), timestamp: toInteger(row.timestamp)}]->(b)
        """
        g.query(query, {'batch': batch})
    edges_time = time.time() - edges_start

    total_load_time = time.time() - start_wall_clock
    edges_per_sec = total_edges / edges_time if edges_time > 0 else 0

    result = {
        "database": "FalkorDB",
        "nodes": total_nodes,
        "relationships": total_edges,
        "nodes_load_time_sec": round(nodes_time, 2),
        "edges_load_time_sec": round(edges_time, 2),
        "total_wall_clock_load_time_sec": round(total_load_time, 2),
        "throughput_edges_per_sec": round(edges_per_sec, 2),
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
    }
    save_loading_result(result)
    return result

def save_loading_result(result):
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    res_file = RESULTS_DIR / "data_loading_results.json"
    data = {}
    if res_file.exists():
        try:
            with open(res_file, "r") as f:
                data = json.load(f)
        except Exception:
            data = {}
    
    data[result["database"]] = result
    with open(res_file, "w") as f:
        json.dump(data, f, indent=2)
    print(f"Saved loading metrics to {res_file}")

if __name__ == "__main__":
    # Runs FalkorDB or Kuzu embedded DB fallback
    load_falkordb()
