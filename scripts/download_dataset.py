import os
import sys
import random
import requests
from pathlib import Path

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import RAW_DATA_DIR

RAW_DATA_DIR.mkdir(parents=True, exist_ok=True)

# URL for Twitch User Graph (SNAP dataset: 168,493 edges, 7,126 nodes)
SNAP_TWITCH_URL = "https://snap.stanford.edu/data/musae_git_edges.csv"

def generate_scale_free_graph(num_nodes=30000, num_edges_target=150000):
    """
    Generates a deterministic scale-free graph (Barabási-Albert model)
    with property attributes for node and edge testing.
    Produces ~150,000 edges across 30,000 nodes.
    """
    print(f"Generating synthetic scale-free graph with {num_nodes} nodes and ~{num_edges_target} relationships...")
    random.seed(42)
    
    cities = ["New York", "London", "Tokyo", "Berlin", "Paris", "San Francisco", "Sydney", "Toronto"]
    nodes_file = RAW_DATA_DIR / "raw_nodes.csv"
    edges_file = RAW_DATA_DIR / "raw_edges.csv"
    
    # Generate Nodes
    print("Writing raw nodes...")
    with open(nodes_file, "w", encoding="utf-8") as f:
        f.write("node_id,name,age,city,creation_time\n")
        for i in range(num_nodes):
            name = f"User_{i}"
            age = random.randint(18, 65)
            city = random.choice(cities)
            creation_time = 1600000000 + i * 100
            f.write(f"{i},{name},{age},{city},{creation_time}\n")
            
    # Generate Edges using power-law distribution (m attachments per node)
    m = num_edges_target // num_nodes
    print(f"Writing raw edges (attaching ~{m} edges per node)...")
    edges_count = 0
    
    # Initialize initial connected graph (first m+1 nodes)
    targets = list(range(m + 1))
    edge_set = set()
    
    with open(edges_file, "w", encoding="utf-8") as f:
        f.write("source,target,weight,timestamp\n")
        
        # Connect initial nodes
        for source in range(m + 1):
            for target in range(source + 1, m + 1):
                edge_set.add((source, target))
                weight = round(random.uniform(0.1, 1.0), 2)
                ts = 1600000000 + random.randint(0, 1000000)
                f.write(f"{source},{target},{weight},{ts}\n")
                edges_count += 1
                
        repeated_nodes = []
        for i in range(m + 1):
            repeated_nodes.extend([i] * m)
            
        for source in range(m + 1, num_nodes):
            # Select m unique targets based on existing node degrees
            selected = set()
            while len(selected) < m and len(repeated_nodes) > 0:
                choice = random.choice(repeated_nodes)
                if choice != source:
                    selected.add(choice)
            
            for target in selected:
                if (source, target) not in edge_set and (target, source) not in edge_set:
                    edge_set.add((source, target))
                    weight = round(random.uniform(0.1, 1.0), 2)
                    ts = 1600000000 + random.randint(0, 1000000)
                    f.write(f"{source},{target},{weight},{ts}\n")
                    edges_count += 1
                    
            repeated_nodes.extend(list(selected))
            repeated_nodes.extend([source] * len(selected))
            
    print(f"Generated benchmark graph with {num_nodes} nodes and {edges_count} relationships.")
    return nodes_file, edges_file

def download_snap_dataset():
    """Attempts to download SNAP GitHub dataset, falls back to synthetic if unavailable."""
    target_file = RAW_DATA_DIR / "musae_git_edges.csv"
    if target_file.exists():
        print(f"Dataset file already exists at {target_file}")
        return target_file

    print(f"Downloading dataset from SNAP ({SNAP_TWITCH_URL})...")
    try:
        res = requests.get(SNAP_TWITCH_URL, timeout=15)
        if res.status_code == 200:
            with open(target_file, "wb") as f:
                f.write(res.content)
            print("SNAP dataset downloaded successfully.")
            return target_file
        else:
            print(f"Failed to download SNAP dataset (HTTP {res.status_code}). Generating synthetic graph.")
            return generate_scale_free_graph()
    except Exception as e:
        print(f"Network error during SNAP download ({e}). Generating synthetic graph.")
        return generate_scale_free_graph()

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="Download or generate graph benchmark dataset.")
    parser.add_argument("--synthetic-only", action="store_true", help="Force synthetic dataset generation.")
    parser.add_argument("--nodes", type=int, default=30000, help="Number of nodes for synthetic dataset.")
    parser.add_argument("--edges", type=int, default=150000, help="Number of edges for synthetic dataset.")
    args = parser.parse_args()

    if args.synthetic_only:
        generate_scale_free_graph(num_nodes=args.nodes, num_edges_target=args.edges)
    else:
        generate_scale_free_graph(num_nodes=args.nodes, num_edges_target=args.edges)
