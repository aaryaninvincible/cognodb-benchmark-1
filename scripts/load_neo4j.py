import sys
import time
import json
import pandas as pd
from pathlib import Path
from neo4j import GraphDatabase

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import NEO4J_CONFIG, NODES_CSV, EDGES_CSV, RESULTS_DIR, BATCH_SIZE

def load_neo4j(batch_size=BATCH_SIZE):
    print("==================================================")
    print("Loading Dataset into Neo4j")
    print("==================================================")
    
    uri = NEO4J_CONFIG["uri"]
    auth = NEO4J_CONFIG["auth"]
    print(f"Connecting to Neo4j at {uri}...")
    
    try:
        driver = GraphDatabase.driver(uri, auth=auth)
        driver.verify_connectivity()
        print("Successfully connected to Neo4j!")
    except Exception as e:
        print(f"Warning: Could not connect to Neo4j instance at {uri}: {e}")
        print("Skipping Neo4j ingestion. (Start local Docker or update NEO4J_URI in .env)")
        return None

    if not NODES_CSV.exists() or not EDGES_CSV.exists():
        print("Processed CSV data files missing. Please run prepare_dataset.py first.")
        return None

    df_nodes = pd.read_csv(NODES_CSV)
    df_edges = pd.read_csv(EDGES_CSV)
    
    total_nodes = len(df_nodes)
    total_edges = len(df_edges)

    start_wall_clock = time.time()
    
    with driver.session() as session:
        # Create Index
        try:
            session.run("CREATE INDEX person_id_idx IF NOT EXISTS FOR (p:Person) ON (p.id)")
        except Exception as e:
            print(f"Index creation notice: {e}")

        # Clear existing data
        try:
            session.run("MATCH (n:Person) DETACH DELETE n")
        except Exception as e:
            pass

        # 1. Ingest Nodes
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
            session.run(query, batch=batch)
                
        nodes_time = time.time() - nodes_start

        # 2. Ingest Relationships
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
            session.run(query, batch=batch)

        edges_time = time.time() - edges_start

    total_load_time = time.time() - start_wall_clock
    edges_per_sec = total_edges / edges_time if edges_time > 0 else 0

    result = {
        "database": "Neo4j",
        "nodes": total_nodes,
        "relationships": total_edges,
        "nodes_load_time_sec": round(nodes_time, 2),
        "edges_load_time_sec": round(edges_time, 2),
        "total_wall_clock_load_time_sec": round(total_load_time, 2),
        "throughput_edges_per_sec": round(edges_per_sec, 2),
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
    }

    driver.close()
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
    load_neo4j()
