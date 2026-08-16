# Graph Database Benchmark Final Report

**Generated**: 2026-08-06 21:48:05

## 1. Data Ingestion & Loading Throughput

| Database | Nodes Loaded | Relationships Loaded | Total Wall-Clock Time (s) | Throughput (Edges/sec) |
| :--- | :---: | :---: | :---: | :---: |
| **KuzuDB** | 30,000 | 149,985 | 0.32 | **848,896.90** |
| **CognoDB Cloud** | 30,000 | 149,985 | 41.98 | **4,259.49** |
| **Neo4j** | 30,000 | 149,985 | 19.78 | **10,915.04** |
| **Memgraph** | 30,000 | 149,985 | 7.94 | **24,119.69** |
| **ArangoDB** | 30,000 | 149,985 | 5.26 | **33,853.40** |


## 2. Workload Latency Comparison (p50 / p95 in ms)

| Workload | Metric | **KuzuDB** | **CognoDB Cloud** | **Neo4j** | **Memgraph** | **ArangoDB** |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| Point Lookup (by ID) | p50 (ms) | 7.40 | 301.68 | 5.23 | 1.66 | 44.15 |
|  | p95 (ms) | 8.48 | 305.65 | 6.64 | 5.07 | 47.86 |
| Filtered Lookup (age & city) | p50 (ms) | 2.00 | 321.80 | 10.96 | 3.39 | 44.02 |
|  | p95 (ms) | 2.65 | 330.51 | 16.65 | 4.26 | 46.32 |
| 1-Hop Traversal | p50 (ms) | 3.12 | 302.60 | 5.63 | 1.56 | N/A |
|  | p95 (ms) | 4.01 | 309.91 | 7.83 | 2.26 | N/A |
| 2-Hop Traversal | p50 (ms) | 5.06 | 300.88 | 5.26 | 1.02 | N/A |
|  | p95 (ms) | 6.65 | 319.64 | 6.71 | 1.86 | N/A |
| 3-Hop Traversal | p50 (ms) | 5.05 | 304.05 | 5.40 | 1.03 | N/A |
|  | p95 (ms) | 6.25 | 416.03 | 8.21 | 1.76 | N/A |
| Aggregation Latency | p50 (ms) | 6.53 | 405.55 | 25.73 | 20.07 | N/A |
|  | p95 (ms) | 8.17 | 655.30 | 31.09 | 51.58 | N/A |


## 3. Mixed Workload Throughput (Stated Concurrency)

| Database | Concurrency | Total Operations | Duration (s) | Throughput (Ops/sec) | p50 (ms) | p95 (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **KuzuDB** | 4 | 1,784 | 5.01 | **356.43** | 8.10 | 11.21 |
| **CognoDB Cloud** | 4 | 52 | 5.18 | **10.03** | 289.93 | 1209.90 |
| **Neo4j** | 4 | 2,988 | 5.01 | **596.97** | 6.01 | 10.50 |
| **Memgraph** | 4 | 5,077 | 5.00 | **1,014.97** | 3.79 | 5.70 |
| **ArangoDB** | 4 | 0 | 5.04 | **0.00** | 0.00 | 0.00 |