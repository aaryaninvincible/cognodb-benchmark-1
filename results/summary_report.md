# Graph Database Benchmark Final Report

**Generated**: 2026-08-06 16:36:25

## 1. Data Ingestion & Loading Throughput

| Database | Nodes Loaded | Relationships Loaded | Total Wall-Clock Time (s) | Throughput (Edges/sec) |
| :--- | :---: | :---: | :---: | :---: |
| **KuzuDB** | 30,000 | 149,985 | 0.32 | **848,896.90** |
| **CognoDB Cloud** | 30,000 | 149,985 | 41.98 | **4,259.49** |


## 2. Workload Latency Comparison (p50 / p95 in ms)

| Workload | Metric | **KuzuDB** | **CognoDB Cloud** |
| :--- | :--- | :---: | :---: |
| Point Lookup (by ID) | p50 (ms) | 4.45 | 283.33 |
|  | p95 (ms) | 6.93 | 286.42 |
| Filtered Lookup (age & city) | p50 (ms) | 1.52 | 295.73 |
|  | p95 (ms) | 1.99 | 299.59 |
| 1-Hop Traversal | p50 (ms) | 2.74 | 283.77 |
|  | p95 (ms) | 3.76 | 292.92 |
| 2-Hop Traversal | p50 (ms) | 4.63 | 280.38 |
|  | p95 (ms) | 45.22 | 283.63 |
| 3-Hop Traversal | p50 (ms) | 4.60 | 282.51 |
|  | p95 (ms) | 5.97 | 285.29 |
| Aggregation Latency | p50 (ms) | 4.19 | 324.42 |
|  | p95 (ms) | 15.90 | 330.32 |


## 3. Mixed Workload Throughput (Stated Concurrency)

| Database | Concurrency | Total Operations | Duration (s) | Throughput (Ops/sec) | p50 (ms) | p95 (ms) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **KuzuDB** | 4 | 2,212 | 5.00 | **442.11** | 6.66 | 8.39 |
| **CognoDB Cloud** | 4 | 58 | 5.28 | **10.99** | 286.69 | 483.68 |