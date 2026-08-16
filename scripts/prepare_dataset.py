import sys
import pandas as pd
from pathlib import Path

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import RAW_DATA_DIR, PROCESSED_DATA_DIR, NODES_CSV, EDGES_CSV

PROCESSED_DATA_DIR.mkdir(parents=True, exist_ok=True)

def prepare_data():
    """
    Cleans and prepares raw graph data into standard normalized CSVs:
    - nodes.csv: node_id (int), name (str), age (int), city (str), creation_time (int)
    - edges.csv: source (int), target (int), weight (float), timestamp (int)
    """
    raw_nodes_file = RAW_DATA_DIR / "raw_nodes.csv"
    raw_edges_file = RAW_DATA_DIR / "raw_edges.csv"

    if not raw_nodes_file.exists() or not raw_edges_file.exists():
        print("Raw dataset files not found. Running dataset download/generator first...")
        from scripts.download_dataset import generate_scale_free_graph
        generate_scale_free_graph()

    print("Loading raw node and edge files...")
    df_nodes = pd.read_csv(raw_nodes_file)
    df_edges = pd.read_csv(raw_edges_file)

    # Ensure correct data types
    df_nodes['node_id'] = df_nodes['node_id'].astype(int)
    df_nodes['age'] = df_nodes['age'].astype(int)
    df_edges['source'] = df_edges['source'].astype(int)
    df_edges['target'] = df_edges['target'].astype(int)
    df_edges['weight'] = df_edges['weight'].astype(float)

    print(f"Exporting processed nodes ({len(df_nodes):,} rows) to {NODES_CSV}...")
    df_nodes.to_csv(NODES_CSV, index=False)

    print(f"Exporting processed edges ({len(df_edges):,} rows) to {EDGES_CSV}...")
    df_edges.to_csv(EDGES_CSV, index=False)

    print("Dataset preparation complete!")
    print(f"Nodes: {len(df_nodes):,}")
    print(f"Relationships: {len(df_edges):,}")

if __name__ == "__main__":
    prepare_data()
