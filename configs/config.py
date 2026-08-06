import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables from .env file
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

# Benchmark Configuration Settings
BATCH_SIZE = int(os.getenv("BATCH_SIZE", "2000"))
WARMUP_ITERATIONS = int(os.getenv("WARMUP_ITERATIONS", "5"))
BENCHMARK_ITERATIONS = int(os.getenv("BENCHMARK_ITERATIONS", "30"))
CONCURRENCY = int(os.getenv("CONCURRENCY", "4"))
QUERY_TIMEOUT_SECONDS = int(os.getenv("QUERY_TIMEOUT_SECONDS", "30"))

# Path Settings
DATA_DIR = BASE_DIR / "data"
RAW_DATA_DIR = DATA_DIR / "raw"
PROCESSED_DATA_DIR = DATA_DIR / "processed"
RESULTS_DIR = BASE_DIR / "results"

NODES_CSV = PROCESSED_DATA_DIR / "nodes.csv"
EDGES_CSV = PROCESSED_DATA_DIR / "edges.csv"

# Credentials Config
COGNODB_CONFIG = {
    "uri": os.getenv("COGNODB_URI", "bolt+s://db-9622f770.databases.cognodb.com"),
    "auth": (
        os.getenv("COGNODB_USER", "cognodb"),
        os.getenv("COGNODB_PASSWORD", "3b344c5cf62725b619e299a517610cb7")
    )
}

NEO4J_CONFIG = {
    "uri": os.getenv("NEO4J_URI", "bolt://localhost:7687"),
    "auth": (
        os.getenv("NEO4J_USER", "neo4j"),
        os.getenv("NEO4J_PASSWORD", "password")
    )
}

MEMGRAPH_CONFIG = {
    "uri": os.getenv("MEMGRAPH_URI", "bolt://localhost:7688"),
    "auth": (
        os.getenv("MEMGRAPH_USER", ""),
        os.getenv("MEMGRAPH_PASSWORD", "")
    )
}

ARANGODB_CONFIG = {
    "url": os.getenv("ARANGODB_URL", "http://localhost:8529"),
    "username": os.getenv("ARANGODB_USER", "root"),
    "password": os.getenv("ARANGODB_PASSWORD", "password"),
    "database": os.getenv("ARANGODB_DATABASE", "benchmark_db")
}

FALKORDB_CONFIG = {
    "host": os.getenv("FALKORDB_HOST", "localhost"),
    "port": int(os.getenv("FALKORDB_PORT", "6379")),
    "password": os.getenv("FALKORDB_PASSWORD", "")
}
