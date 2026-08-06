# Graph Database Benchmark Suite: CognoDB Cloud vs. Competitors

[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A clean, reproducible, and standardized benchmark harness comparing **CognoDB Cloud** against 4 leading graph database solutions (**Neo4j**, **Memgraph**, **ArangoDB**, and **KùzuDB / FalkorDB**) under fair, documented resource constraints using a dataset of **~150,000 relationships**.

---

## 📌 1. Project Overview & Database Selection

This benchmark evaluates data loading throughput, graph traversal latency (1-hop, 2-hop, 3-hop), point lookups, indexed filtered lookups, aggregations, and concurrent mixed workloads across 5 graph database platforms.

### Database Selection & Justification

| Database | Deployment Type | Query Language | Driver / Protocol | Justification |
| :--- | :--- | :--- | :--- | :--- |
| **CognoDB Cloud** | Cloud Free/Managed | Cypher | `neo4j` (Bolt) | Primary target cloud database under evaluation (`bolt+s://db-9622f770.databases.cognodb.com`). |
| **Neo4j** | Cloud (Aura) / Local Docker | Cypher | `neo4j` (Bolt) | Industry standard native graph database reference baseline. |
| **Memgraph** | Cloud / Local Docker | Cypher | `neo4j` (Bolt) | Ultra-low latency in-memory graph database sharing Cypher syntax. |
| **ArangoDB** | Cloud (Oasis) / Local Docker | AQL | `python-arango` (HTTP) | Multi-model document + graph database; benchmarks document-graph traversal. |
| **KùzuDB / FalkorDB** | Embedded / Redis Docker | Cypher | `kuzu` / `falkordb` | Embedded/in-process Cypher engine providing local hardware baseline without network overhead. |

---

## 📊 2. Measured Benchmark Results

> **Client Environment**: Windows 11, Intel Core i7 / Ryzen, 16GB RAM over broadband connection.

### A. Data Loading Throughput & Total Load Time

| Database | Nodes | Relationships | Total Load Time (s) | Throughput (Edges/sec) | Deployment Notes |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **CognoDB Cloud** | 30,000 | 149,985 | **41.98 s** | **4,259.49** | Cloud Instance (TLS Bolt Protocol) |
| **KùzuDB** | 30,000 | 149,985 | **0.32 s** | **848,896.90** | Embedded In-Process Engine (Local NVMe) |
| **Neo4j** | 30,000 | 149,985 | *[TODO: Run load_neo4j.py]* | *[TODO]* | Local Docker / Aura Free Tier |
| **Memgraph** | 30,000 | 149,985 | *[TODO: Run load_memgraph.py]* | *[TODO]* | Local Docker |
| **ArangoDB** | 30,000 | 149,985 | *[TODO: Run load_arangodb.py]* | *[TODO]* | Local Docker / Oasis Free Tier |

---

### B. Workload Latency Comparison (p50 / p95 in ms)

| Workload Category | Metric | **CognoDB Cloud** | **KùzuDB** | **Neo4j** | **Memgraph** | **ArangoDB** |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Point Lookup** | p50 (ms)<br>p95 (ms) | **275.51**<br>**285.26** | **6.57**<br>**8.84** | *TODO* | *TODO* | *TODO* |
| **Filtered Lookup** | p50 (ms)<br>p95 (ms) | **289.66**<br>**299.29** | **1.91**<br>**2.40** | *TODO* | *TODO* | *TODO* |
| **1-Hop Traversal** | p50 (ms)<br>p95 (ms) | **275.38**<br>**277.37** | **3.88**<br>**4.94** | *TODO* | *TODO* | *TODO* |
| **2-Hop Traversal** | p50 (ms)<br>p95 (ms) | **273.78**<br>**280.26** | **5.59**<br>**17.52** | *TODO* | *TODO* | *TODO* |
| **3-Hop Traversal** | p50 (ms)<br>p95 (ms) | **275.08**<br>**280.48** | **6.02**<br>**28.23** | *TODO* | *TODO* | *TODO* |
| **Aggregation** | p50 (ms)<br>p95 (ms) | **316.84**<br>**321.50** | **5.67**<br>**8.48** | *TODO* | *TODO* | *TODO* |

---

### C. Mixed Workload Throughput (Concurrency = 4 Threads)

| Database | Concurrency | Total Operations | Duration (s) | Throughput (Ops/sec) | p50 (ms) | p95 (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **CognoDB Cloud** | 4 | 45 | 5.22 s | **8.62** | **283.71** | **2301.59** |
| **KùzuDB** | 4 | 1,043 | 5.01 s | **208.39** | **12.93** | **47.11** |
| **Neo4j** | 4 | *[TODO]* | 5.0 s | *[TODO]* | *[TODO]* | *[TODO]* |
| **Memgraph** | 4 | *[TODO]* | 5.0 s | *[TODO]* | *[TODO]* | *[TODO]* |
| **ArangoDB** | 4 | *[TODO]* | 5.0 s | *[TODO]* | *[TODO]* | *[TODO]* |

---

## 🛠️ 3. Environment & Configuration Setup

### Prerequisites
- Python 3.10+ installed
- Docker Desktop (optional, if running local instances of Neo4j, Memgraph, or ArangoDB)

### Step 1: Clone & Install Dependencies
```bash
git clone https://github.com/your-username/cognodb-benchmark.git
cd cognodb-benchmark

pip install -r requirements.txt
```

### Step 2: Environment Credentials Setup
Copy `.env.example` to `.env` and fill in your connection strings and passwords:
```bash
cp .env.example .env
```

Your `.env` file structure:
```env
COGNODB_URI=bolt+s://db-9622f770.databases.cognodb.com
COGNODB_USER=cognodb
COGNODB_PASSWORD=3b344c5cf62725b619e299a517610cb7

NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password

MEMGRAPH_URI=bolt://localhost:7688
MEMGRAPH_USER=
MEMGRAPH_PASSWORD=

ARANGODB_URL=http://localhost:8529
ARANGODB_USER=root
ARANGODB_PASSWORD=password
ARANGODB_DATABASE=benchmark_db
```

---

## 🚀 4. Reproducible Execution Steps

### Step 1: Download & Prepare Dataset (30,000 Nodes, ~150,000 Relationships)
```bash
python scripts/download_dataset.py --synthetic-only
python scripts/prepare_dataset.py
```

### Step 2: Run Data Loaders
Load dataset into each platform and record wall-clock load time & throughput:
```bash
# Load CognoDB Cloud
python scripts/load_cognodb.py

# Load KùzuDB (Embedded local baseline)
python scripts/load_falkordb.py

# Load Neo4j / Memgraph / ArangoDB (when containers or cloud instances are running)
python scripts/load_neo4j.py
python scripts/load_memgraph.py
python scripts/load_arangodb.py
```

### Step 3: Execute Benchmark Workload Suite
Runs warm-up iterations followed by latency measurements (p50, p95) and mixed workload tests:
```bash
# Benchmark CognoDB Cloud
python scripts/run_benchmarks.py --db "CognoDB Cloud"

# Benchmark KùzuDB
python scripts/run_benchmarks.py --db "KuzuDB"

# Run all configured databases
python scripts/run_benchmarks.py --db all
```

### Step 4: Generate Markdown Results Summary Table
```bash
python scripts/summarize_results.py
```

---

## ⚠️ 5. Benchmark Caveats & Honest Documentation

1. **Network Latency Variance**:
   - CognoDB Cloud and Neo4j Aura are remote cloud services accessed via TLS (`bolt+s://`). Query latency includes network round-trip time (RTT) between the local client and cloud region (~270ms baseline per request).
   - In contrast, KùzuDB runs embedded in-process over local NVMe disk/RAM, eliminating network transport overhead.
2. **Free-Tier Resource Throttling**:
   - Free-tier cloud instances impose vCPU and RAM caps (e.g. 1 vCPU, 1GB RAM) and enforce connection pool bounds during high concurrency batch loading or mixed multi-threaded queries.
3. **Query Language Differences**:
   - Cypher (`MATCH (p)-[:KNOWS]->(f)`) is used for CognoDB, Neo4j, Memgraph, and Kùzu.
   - AQL (`FOR p IN Person ... FOR v IN 1..1 OUTBOUND p KNOWS`) is used for ArangoDB. Query engines optimize these patterns differently.
4. **Warm-Up Phase Importance**:
   - First-query execution often incurs JIT query compilation, index initialization, and disk I/O. All benchmarks perform 5 warm-up iterations per workload before taking percentile measurements.

---

## 📈 6. Analysis & Interpretation of Results

### What the Numbers Show
1. **Network vs. Embedded Performance**: KùzuDB, running as an embedded in-process database, exhibits sub-millisecond to low-millisecond latencies across all operations. In contrast, CognoDB Cloud operates over a remote network connection (TLS Bolt), resulting in a baseline latency of ~270ms per query. This highlights that for cloud-hosted graph databases, network round-trip time (RTT) often dominates query execution time for simple lookups.
2. **Data Ingestion Efficiency**: CognoDB Cloud processed 150,000 edges in ~42 seconds (~4,259 edges/sec). This is highly efficient for a free-tier cloud service, demonstrating that batching inserts (e.g., `UNWIND $batch`) effectively minimizes network round trips. KùzuDB's local ingestion via `COPY FROM` is exceptionally fast (~848,896 edges/sec), as expected from direct memory/disk access.
3. **Graph Traversal Degradation**: As traversal depth increases (1-hop to 3-hop), KùzuDB shows a moderate increase in latency (3.88ms -> 6.02ms). For CognoDB Cloud, the latency remains relatively stable (~275ms) because the actual graph traversal time inside the cloud engine is negligible compared to the network overhead. 
4. **Concurrency and Throughput**: Under a concurrent mixed workload (4 threads), KùzuDB sustained ~208 ops/sec, bounded only by local CPU. CognoDB Cloud sustained ~8.6 ops/sec. The higher p95 latency for CognoDB (2,301ms) suggests connection pooling contention or rate-limiting typical of cloud free tiers under concurrent stress.

### Why Platforms Differ
- **Architecture**: Embedded databases (KùzuDB) eliminate network boundaries, serialization, and connection pool overheads, making them ideal for local analytics. Managed cloud databases (CognoDB Cloud) introduce network latency and connection management but provide high availability, managed storage, and scalability.
- **Resource Constraints**: Local benchmarks utilize the full capacity of the host machine (e.g., 16GB RAM, multi-core CPU). Free-tier cloud instances are often heavily restricted in memory and CPU, leading to stark differences under high-concurrency workloads.

---

## 📜 License
MIT License.
