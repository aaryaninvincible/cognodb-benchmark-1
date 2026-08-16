import sys
import time
import json
import pandas as pd
from pathlib import Path
from arango import ArangoClient

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import ARANGODB_CONFIG, NODES_CSV, EDGES_CSV, RESULTS_DIR, BATCH_SIZE

def load_arangodb(batch_size=BATCH_SIZE):
    print("==================================================")
    print("Loading Dataset into ArangoDB")
    print("==================================================")
    
    url = ARANGODB_CONFIG["url"]
    username = ARANGODB_CONFIG["username"]
    password = ARANGODB_CONFIG["password"]
    db_name = ARANGODB_CONFIG["database"]
    
    print(f"Connecting to ArangoDB at {url}...")
    
    try:
        client = ArangoClient(hosts=url)
        # Connect to system database to verify connection
        sys_db = client.db('_system', username=username, password=password)
        
        # Create benchmark database if not exists
        if not sys_db.has_database(db_name):
            sys_db.create_database(db_name)
            
        db = client.db(db_name, username=username, password=password)
        print(f"Successfully connected to ArangoDB database '{db_name}'!")
    except Exception as e:
        print(f"Warning: Could not connect to ArangoDB at {url}: {e}")
        print("Skipping ArangoDB ingestion. (Start local ArangoDB container or update ARANGODB_URL)")
        return None

    if not NODES_CSV.exists() or not EDGES_CSV.exists():
        print("Processed CSV data files missing. Please run prepare_dataset.py first.")
        return None

    df_nodes = pd.read_csv(NODES_CSV)
    df_edges = pd.read_csv(EDGES_CSV)
    
    total_nodes = len(df_nodes)
    total_edges = len(df_edges)

    # Setup Collections & Graph
    if db.has_graph('social_graph'):
        db.delete_graph('social_graph', drop_collections=True)

    persons = db.create_collection('Person')
    # Create persistent index on person_id
    persons.add_persistent_index(fields=['id'], unique=True)
    
    knows = db.create_edge_collection('KNOWS')
    
    start_wall_clock = time.time()

    # 1. Ingest Nodes (Documents)
    nodes_start = time.time()
    node_records = []
    for row in df_nodes.to_dict("records"):
        node_records.append({
            "_key": str(row["node_id"]),
            "id": int(row["node_id"]),
            "name": str(row["name"]),
            "age": int(row["age"]),
            "city": str(row["city"]),
            "creation_time": int(row["creation_time"])
        })
        
    for i in range(0, total_nodes, batch_size):
        batch = node_records[i : i + batch_size]
        persons.insert_many(batch, overwrite=True)
        
    nodes_time = time.time() - nodes_start

    # 2. Ingest Edges
    edges_start = time.time()
    edge_records = []
    for row in df_edges.to_dict("records"):
        edge_records.append({
            "_from": f"Person/{row['source']}",
            "_to": f"Person/{row['target']}",
            "weight": float(row["weight"]),
            "timestamp": int(row["timestamp"])
        })
        
    for i in range(0, total_edges, batch_size):
        batch = edge_records[i : i + batch_size]
        knows.insert_many(batch)

    edges_time = time.time() - edges_start

    total_load_time = time.time() - start_wall_clock
    edges_per_sec = total_edges / edges_time if edges_time > 0 else 0

    result = {
        "database": "ArangoDB",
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
    load_arangodb()
