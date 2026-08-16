import sys
import time
import json
import pandas as pd
from pathlib import Path
from neo4j import GraphDatabase

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import COGNODB_CONFIG, NODES_CSV, EDGES_CSV, RESULTS_DIR, BATCH_SIZE

RESULTS_DIR.mkdir(parents=True, exist_ok=True)

def load_cognodb(batch_size=BATCH_SIZE):
    print("==================================================")
    print("Loading Dataset into CognoDB Cloud")
    print("==================================================")
    
    uri = COGNODB_CONFIG["uri"]
    auth = COGNODB_CONFIG["auth"]
    print(f"Connecting to CognoDB Cloud at {uri}...")
    
    driver = GraphDatabase.driver(uri, auth=auth)
    
    # Test connection
    try:
        driver.verify_connectivity()
        print("Successfully connected to CognoDB Cloud!")
    except Exception as e:
        print(f"Error connecting to CognoDB Cloud: {e}")
        return None

    # Load CSVS
    if not NODES_CSV.exists() or not EDGES_CSV.exists():
        print("Processed CSV data files missing. Please run prepare_dataset.py first.")
        return None

    df_nodes = pd.read_csv(NODES_CSV)
    df_edges = pd.read_csv(EDGES_CSV)
    
    total_nodes = len(df_nodes)
    total_edges = len(df_edges)

    print(f"Dataset summary: {total_nodes:,} nodes, {total_edges:,} relationships.")
    
    start_wall_clock = time.time()
    
    with driver.session() as session:
        # Create Index for primary key lookups
        print("Creating index on :Person(id)...")
        try:
            session.run("CREATE INDEX person_id_idx IF NOT EXISTS FOR (p:Person) ON (p.id)")
        except Exception as e:
            print(f"Index creation warning/notice: {e}")

        # Clear existing data (optional / optional cleanup)
        print("Clearing existing sample nodes (if any)...")
        try:
            session.run("MATCH (n:Person) DETACH DELETE n")
        except Exception as e:
            print(f"Cleanup warning: {e}")

        # 1. Ingest Nodes
        print(f"Ingesting {total_nodes:,} nodes in batches of {batch_size}...")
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
            if (i + batch_size) % 10000 == 0 or (i + batch_size) >= total_nodes:
                print(f"  Processed {min(i + batch_size, total_nodes):,}/{total_nodes:,} nodes...")
                
        nodes_time = time.time() - nodes_start
        print(f"Nodes loaded in {nodes_time:.2f} seconds.")

        # 2. Ingest Relationships
        print(f"Ingesting {total_edges:,} relationships in batches of {batch_size}...")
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
            if (i + batch_size) % 10000 == 0 or (i + batch_size) >= total_edges:
                print(f"  Processed {min(i + batch_size, total_edges):,}/{total_edges:,} relationships...")

        edges_time = time.time() - edges_start
        print(f"Relationships loaded in {edges_time:.2f} seconds.")

    total_load_time = time.time() - start_wall_clock
    edges_per_sec = total_edges / edges_time if edges_time > 0 else 0
    total_throughput = total_edges / total_load_time if total_load_time > 0 else 0

    print("==================================================")
    print("CognoDB Cloud Loading Summary")
    print(f"Total Nodes: {total_nodes:,}")
    print(f"Total Relationships: {total_edges:,}")
    print(f"Total Wall-Clock Load Time: {total_load_time:.2f} seconds")
    print(f"Edge Load Throughput: {edges_per_sec:.2f} edges/sec")
    print("==================================================")

    result = {
        "database": "CognoDB Cloud",
        "nodes": total_nodes,
        "relationships": total_edges,
        "nodes_load_time_sec": round(nodes_time, 2),
        "edges_load_time_sec": round(edges_time, 2),
        "total_wall_clock_load_time_sec": round(total_load_time, 2),
        "throughput_edges_per_sec": round(edges_per_sec, 2),
        "overall_throughput_eps": round(total_throughput, 2),
        "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
    }

    driver.close()
    
    # Save loader benchmark results
    save_loading_result(result)
    return result

def save_loading_result(result):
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
    load_cognodb()
