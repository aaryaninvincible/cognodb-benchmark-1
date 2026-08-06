import sys
import json
import pandas as pd
from pathlib import Path

# Add project root to path
sys.path.append(str(Path(__file__).resolve().parent.parent))
from configs.config import RESULTS_DIR

def summarize_results():
    print("==================================================")
    print("Generating Benchmark Summary Report")
    print("==================================================")

    loading_file = RESULTS_DIR / "data_loading_results.json"
    benchmark_file = RESULTS_DIR / "benchmark_results.json"

    loading_data = {}
    if loading_file.exists():
        with open(loading_file, "r") as f:
            loading_data = json.load(f)

    benchmark_data = {}
    if benchmark_file.exists():
        with open(benchmark_file, "r") as f:
            benchmark_data = json.load(f)

    md_report = []
    md_report.append("# Graph Database Benchmark Final Report\n")
    md_report.append(f"**Generated**: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')}\n")

    # 1. Data Loading Table
    md_report.append("## 1. Data Ingestion & Loading Throughput\n")
    md_report.append("| Database | Nodes Loaded | Relationships Loaded | Total Wall-Clock Time (s) | Throughput (Edges/sec) |")
    md_report.append("| :--- | :---: | :---: | :---: | :---: |")

    if loading_data:
        for db, info in loading_data.items():
            nodes = f"{info.get('nodes', 0):,}"
            edges = f"{info.get('relationships', 0):,}"
            total_time = f"{info.get('total_wall_clock_load_time_sec', 0.0):.2f}"
            tput = f"{info.get('throughput_edges_per_sec', 0.0):,.2f}"
            md_report.append(f"| **{db}** | {nodes} | {edges} | {total_time} | **{tput}** |")
    else:
        md_report.append("| *No loading results available yet* | - | - | - | - |")

    md_report.append("\n")

    # 2. Query Latency & Throughput Table
    md_report.append("## 2. Workload Latency Comparison (p50 / p95 in ms)\n")
    md_report.append("| Workload | Metric | " + " | ".join([f"**{db}**" for db in benchmark_data.keys()]) + " |")
    md_report.append("| :--- | :--- | " + " | ".join([":---:" for _ in benchmark_data.keys()]) + " |")

    workloads = [
        ("Point Lookup (by ID)", "point_lookup"),
        ("Filtered Lookup (age & city)", "filtered_lookup"),
        ("1-Hop Traversal", "1_hop_traversal"),
        ("2-Hop Traversal", "2_hop_traversal"),
        ("3-Hop Traversal", "3_hop_traversal"),
        ("Aggregation Latency", "aggregation")
    ]

    for label, key in workloads:
        p50_row = [label, "p50 (ms)"]
        p95_row = ["", "p95 (ms)"]
        
        for db, bdata in benchmark_data.items():
            wdata = bdata.get(key, {})
            if wdata and wdata.get("status") == "SUCCESS":
                p50_row.append(f"{wdata.get('p50_ms'):.2f}")
                p95_row.append(f"{wdata.get('p95_ms'):.2f}")
            else:
                p50_row.append("N/A")
                p95_row.append("N/A")

        md_report.append("| " + " | ".join(p50_row) + " |")
        md_report.append("| " + " | ".join(p95_row) + " |")

    md_report.append("\n")

    # 3. Mixed Workload Table
    md_report.append("## 3. Mixed Workload Throughput (Stated Concurrency)\n")
    md_report.append("| Database | Concurrency | Total Operations | Duration (s) | Throughput (Ops/sec) | p50 (ms) | p95 (ms) |")
    md_report.append("| :--- | :---: | :---: | :---: | :---: | :---: | :---: |")

    for db, bdata in benchmark_data.items():
        wdata = bdata.get("mixed_workload", {})
        if wdata and wdata.get("status") == "SUCCESS":
            conc = wdata.get("concurrency", 4)
            ops = f"{wdata.get('total_ops', 0):,}"
            dur = f"{wdata.get('duration_sec', 0.0):.2f}"
            tput = f"{wdata.get('throughput_ops_per_sec', 0.0):,.2f}"
            p50 = f"{wdata.get('p50_ms', 0.0):.2f}"
            p95 = f"{wdata.get('p95_ms', 0.0):.2f}"
            md_report.append(f"| **{db}** | {conc} | {ops} | {dur} | **{tput}** | {p50} | {p95} |")

    md_report_text = "\n".join(md_report)
    print("\n" + md_report_text)

    # Save to file
    summary_file = RESULTS_DIR / "summary_report.md"
    with open(summary_file, "w") as f:
        f.write(md_report_text)
        
    print(f"\nSaved Markdown summary report to {summary_file}")

if __name__ == "__main__":
    summarize_results()
