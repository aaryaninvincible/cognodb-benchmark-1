import sys
import time
import json
import random
import numpy as np
import pandas as pd
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import (
    COGNODB_CONFIG, NEO4J_CONFIG, MEMGRAPH_CONFIG, ARANGODB_CONFIG, FALKORDB_CONFIG,
    WARMUP_ITERATIONS, BENCHMARK_ITERATIONS, CONCURRENCY, QUERY_TIMEOUT_SECONDS, RESULTS_DIR, PROCESSED_DATA_DIR
)
from neo4j import GraphDatabase

RESULTS_DIR.mkdir(parents=True, exist_ok=True)

class GraphBenchmarkRunner:
    def __init__(self, target_db="CognoDB Cloud"):
        self.target_db = target_db
        self.driver = None
        self.kuzu_conn = None
        self.arango_db = None
        self.falkor_graph = None
        self.sample_ids = list(range(0, 1000))
        self.cities = ["New York", "London", "Tokyo", "Berlin", "Paris", "San Francisco", "Sydney", "Toronto"]

    def connect(self):
        print(f"Connecting to {self.target_db}...")
        if self.target_db in ["CognoDB Cloud", "Neo4j", "Memgraph"]:
            cfg = COGNODB_CONFIG if self.target_db == "CognoDB Cloud" else (NEO4J_CONFIG if self.target_db == "Neo4j" else MEMGRAPH_CONFIG)
            try:
                self.driver = GraphDatabase.driver(cfg["uri"], auth=cfg["auth"])
                self.driver.verify_connectivity()
                print(f"Connected to {self.target_db} via Bolt!")
                return True
            except Exception as e:
                print(f"Failed to connect to {self.target_db}: {e}")
                return False

        elif self.target_db == "KuzuDB":
            import kuzu
            kuzu_path = PROCESSED_DATA_DIR / "kuzu_db"
            if not kuzu_path.exists():
                print("Kuzu database not initialized. Run load_falkordb.py first.")
                return False
            db = kuzu.Database(str(kuzu_path))
            self.kuzu_conn = kuzu.Connection(db)
            print("Connected to KuzuDB embedded!")
            return True

        elif self.target_db == "ArangoDB":
            from arango import ArangoClient
            cfg = ARANGODB_CONFIG
            try:
                client = ArangoClient(hosts=cfg["url"])
                self.arango_db = client.db(cfg["database"], username=cfg["username"], password=cfg["password"])
                print("Connected to ArangoDB!")
                return True
            except Exception as e:
                print(f"Failed to connect to ArangoDB: {e}")
                return False

        elif self.target_db == "FalkorDB":
            from falkordb import FalkorDB
            cfg = FALKORDB_CONFIG
            try:
                falkor = FalkorDB(host=cfg["host"], port=cfg["port"], password=cfg["password"] or None)
                self.falkor_graph = falkor.select_graph("benchmark_graph")
                print("Connected to FalkorDB!")
                return True
            except Exception as e:
                print(f"Failed to connect to FalkorDB: {e}")
                return False

        return False

    def close(self):
        if self.driver:
            self.driver.close()

    def execute_query(self, cypher_query, aql_query=None, params=None):
        if params is None:
            params = {}
        
        start = time.perf_counter()
        
        if self.target_db in ["CognoDB Cloud", "Neo4j", "Memgraph"]:
            with self.driver.session() as session:
                res = session.run(cypher_query, **params)
                _ = list(res)
                
        elif self.target_db == "KuzuDB":
            res = self.kuzu_conn.execute(cypher_query, params)
            while res.has_next():
                _ = res.get_next()
                
        elif self.target_db == "ArangoDB":
            query = aql_query if aql_query else cypher_query
            cursor = self.arango_db.aql.execute(query, bind_vars=params)
            _ = [doc for doc in cursor]

        elif self.target_db == "FalkorDB":
            res = self.falkor_graph.query(cypher_query, params)

        latency_ms = (time.perf_counter() - start) * 1000.0
        return latency_ms

    def benchmark_workload(self, name, cypher_fn, aql_fn=None, iterations=BENCHMARK_ITERATIONS, warmup=WARMUP_ITERATIONS):
        print(f"Running '{name}' (Warmup: {warmup}, Iterations: {iterations})...")
        
        # Warmup Phase
        for _ in range(warmup):
            c_query, params = cypher_fn()
            a_query = aql_fn()[0] if aql_fn else None
            try:
                self.execute_query(c_query, a_query, params)
            except Exception:
                pass
                
        # Measurement Phase
        latencies = []
        errors = 0
        for _ in range(iterations):
            c_query, params = cypher_fn()
            a_query = aql_fn()[0] if aql_fn else None
            try:
                lat = self.execute_query(c_query, a_query, params)
                latencies.append(lat)
            except Exception as e:
                errors += 1

        if not latencies:
            return {
                "workload": name,
                "status": "FAILED",
                "p50_ms": None,
                "p95_ms": None,
                "mean_ms": None,
                "errors": errors
            }

        p50 = float(np.percentile(latencies, 50))
        p95 = float(np.percentile(latencies, 95))
        mean_val = float(np.mean(latencies))
        min_val = float(np.min(latencies))
        max_val = float(np.max(latencies))

        print(f"  Result -> p50: {p50:.2f} ms | p95: {p95:.2f} ms | Mean: {mean_val:.2f} ms")
        
        return {
            "workload": name,
            "status": "SUCCESS",
            "iterations": len(latencies),
            "p50_ms": round(p50, 3),
            "p95_ms": round(p95, 3),
            "mean_ms": round(mean_val, 3),
            "min_ms": round(min_val, 3),
            "max_ms": round(max_val, 3),
            "errors": errors
        }

    def benchmark_mixed_workload(self, duration_sec=5, concurrency=CONCURRENCY):
        print(f"Running Mixed Workload Benchmark ({duration_sec}s, Concurrency={concurrency})...")
        start_time = time.time()
        operations_count = 0
        latencies = []

        def worker():
            nonlocal operations_count
            while time.time() - start_time < duration_sec:
                node_id = random.choice(self.sample_ids)
                query = "MATCH (p:Person {id: $id})-[:KNOWS]->(f:Person) RETURN f.id, f.name LIMIT 20"
                aql = "FOR p IN Person FILTER p.id == @id FOR v IN 1..1 OUTBOUND p KNOWS LIMIT 20 RETURN v"
                st = time.perf_counter()
                try:
                    self.execute_query(query, aql, {"id": node_id})
                    latencies.append((time.perf_counter() - st) * 1000.0)
                    operations_count += 1
                except Exception:
                    pass

        with ThreadPoolExecutor(max_workers=concurrency) as executor:
            futures = [executor.submit(worker) for _ in range(concurrency)]
            for f in futures:
                f.result()

        elapsed = time.time() - start_time
        ops_per_sec = operations_count / elapsed if elapsed > 0 else 0

        p50 = float(np.percentile(latencies, 50)) if latencies else 0.0
        p95 = float(np.percentile(latencies, 95)) if latencies else 0.0

        print(f"  Mixed Workload -> Throughput: {ops_per_sec:.2f} ops/sec | p50: {p50:.2f} ms | p95: {p95:.2f} ms")

        return {
            "workload": "Mixed Workload Throughput",
            "status": "SUCCESS",
            "concurrency": concurrency,
            "duration_sec": round(elapsed, 2),
            "total_ops": operations_count,
            "throughput_ops_per_sec": round(ops_per_sec, 2),
            "p50_ms": round(p50, 3),
            "p95_ms": round(p95, 3)
        }

    def run_all_benchmarks(self):
        if not self.connect():
            print(f"Skipping benchmarks for {self.target_db}.")
            return None

        results = {}

        # 1. Point Lookup
        def gen_point_lookup():
            target_id = random.choice(self.sample_ids)
            cypher = "MATCH (p:Person {id: $id}) RETURN p.id, p.name, p.age, p.city"
            aql = "FOR p IN Person FILTER p.id == @id RETURN {id: p.id, name: p.name, age: p.age, city: p.city}"
            return cypher, {"id": target_id}
            
        results["point_lookup"] = self.benchmark_workload(
            "Point Lookup (by ID)", gen_point_lookup,
            aql_fn=lambda: ("FOR p IN Person FILTER p.id == @id RETURN p", {"id": random.choice(self.sample_ids)})
        )

        # 2. Filtered Lookup
        def gen_filtered_lookup():
            city = random.choice(self.cities)
            cypher = "MATCH (p:Person) WHERE p.age > 30 AND p.city = $city RETURN p.id, p.name LIMIT 50"
            aql = "FOR p IN Person FILTER p.age > 30 AND p.city == @city LIMIT 50 RETURN {id: p.id, name: p.name}"
            return cypher, {"city": city}

        results["filtered_lookup"] = self.benchmark_workload(
            "Filtered Lookup (age > 30 & city)", gen_filtered_lookup,
            aql_fn=lambda: ("FOR p IN Person FILTER p.age > 30 AND p.city == @city LIMIT 50 RETURN p", {"city": random.choice(self.cities)})
        )

        # 3. 1-Hop Traversal
        def gen_1hop():
            target_id = random.choice(self.sample_ids)
            cypher = "MATCH (p:Person {id: $id})-[:KNOWS]->(f:Person) RETURN f.id, f.name, f.age LIMIT 50"
            return cypher, {"id": target_id}
            
        def aql_1hop():
            return "FOR p IN Person FILTER p.id == @id FOR v IN 1..1 OUTBOUND p KNOWS LIMIT 50 RETURN {id: v.id, name: v.name, age: v.age}", {"id": random.choice(self.sample_ids)}

        results["1_hop_traversal"] = self.benchmark_workload("1-Hop Traversal", gen_1hop, aql_fn=aql_1hop)

        # 4. 2-Hop Traversal
        def gen_2hop():
            target_id = random.choice(self.sample_ids)
            cypher = "MATCH (p:Person {id: $id})-[:KNOWS*2]->(f2:Person) RETURN count(distinct f2) as neighbor_count"
            return cypher, {"id": target_id}
            
        def aql_2hop():
            return "FOR p IN Person FILTER p.id == @id FOR v IN 2..2 OUTBOUND p KNOWS RETURN DISTINCT v._key", {"id": random.choice(self.sample_ids)}

        results["2_hop_traversal"] = self.benchmark_workload("2-Hop Traversal", gen_2hop, aql_fn=aql_2hop)

        # 5. 3-Hop Traversal
        def gen_3hop():
            target_id = random.choice(self.sample_ids)
            cypher = "MATCH (p:Person {id: $id})-[:KNOWS*3]->(f3:Person) RETURN count(distinct f3) as distant_count"
            return cypher, {"id": target_id}
            
        def aql_3hop():
            return "FOR p IN Person FILTER p.id == @id FOR v IN 3..3 OUTBOUND p KNOWS RETURN DISTINCT v._key", {"id": random.choice(self.sample_ids)}

        results["3_hop_traversal"] = self.benchmark_workload("3-Hop Traversal", gen_3hop, aql_fn=aql_3hop, iterations=15)

        # 6. Aggregation
        def gen_aggregation():
            cypher = "MATCH (p:Person) WHERE p.age >= 25 WITH p.city AS city, AVG(p.age) AS avg_age, COUNT(p) AS count_p RETURN city, avg_age, count_p ORDER BY count_p DESC"
            return cypher, {}
            
        def aql_aggregation():
            return "FOR p IN Person FILTER p.age >= 25 COLLECT city = p.city AGGREGATE avg_age = AVG(p.age), count_p = COUNT(p) SORT count_p DESC RETURN {city, avg_age, count_p}", {}

        results["aggregation"] = self.benchmark_workload("Aggregation Latency", gen_aggregation, aql_fn=aql_aggregation)

        # 7. Mixed Workload
        results["mixed_workload"] = self.benchmark_mixed_workload(duration_sec=5, concurrency=CONCURRENCY)

        self.close()
        save_benchmark_results(self.target_db, results)
        return results

def save_benchmark_results(db_name, results):
    res_file = RESULTS_DIR / "benchmark_results.json"
    data = {}
    if res_file.exists():
        try:
            with open(res_file, "r") as f:
                data = json.load(f)
        except Exception:
            data = {}

    data[db_name] = results
    with open(res_file, "w") as f:
        json.dump(data, f, indent=2)
    print(f"Saved benchmark results for {db_name} to {res_file}")

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="Run graph database workload benchmarks.")
    parser.add_argument("--db", type=str, default="CognoDB Cloud", choices=["CognoDB Cloud", "KuzuDB", "Neo4j", "Memgraph", "ArangoDB", "FalkorDB", "all"], help="Target database to benchmark.")
    args = parser.parse_args()

    if args.db == "all":
        for db in ["CognoDB Cloud", "KuzuDB", "Neo4j", "Memgraph", "ArangoDB", "FalkorDB"]:
            print(f"\n==================================================")
            print(f"Starting Benchmark Suite for: {db}")
            print(f"==================================================")
            runner = GraphBenchmarkRunner(target_db=db)
            runner.run_all_benchmarks()
    else:
        runner = GraphBenchmarkRunner(target_db=args.db)
        runner.run_all_benchmarks()
