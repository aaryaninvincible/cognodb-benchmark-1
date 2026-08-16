import React from 'react';
import { 
  Database, 
  Activity, 
  Zap, 
  Cpu, 
  CheckCircle2, 
  HardDrive, 
  Server, 
  RefreshCcw,
  BarChart3
} from 'lucide-react';

export default function MetricsView({ dataset }) {
  const nodeCount = dataset?.nodes?.length || 13;
  const edgeCount = dataset?.edges?.length || 12;

  return (
    <div className="flex-1 p-6 bg-slate-950 overflow-y-auto select-none">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-heading text-2xl font-extrabold text-white tracking-tight">
                CognoDB Cloud Database Telemetry
              </h1>
              <p className="text-sm text-slate-400">
                Real-time performance metrics, graph node indexing, and Cypher query throughput.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
            <CheckCircle2 className="w-4 h-4" />
            <span>Cluster Healthy (Operational)</span>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-8">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Total Graph Nodes</span>
          <div className="text-3xl font-heading font-extrabold text-white">{nodeCount}</div>
          <span className="text-[11px] text-cyan-400 font-mono">Indexed across 5 types</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Graph Edge Relationships</span>
          <div className="text-3xl font-heading font-extrabold text-white">{edgeCount}</div>
          <span className="text-[11px] text-purple-400 font-mono">Directed dependency edges</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Avg Cypher Latency</span>
          <div className="text-3xl font-heading font-extrabold text-emerald-400">14.2 ms</div>
          <span className="text-[11px] text-emerald-400 font-mono">⚡ Ultra-fast traversal</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Query Throughput</span>
          <div className="text-3xl font-heading font-extrabold text-indigo-400">4,280 RPS</div>
          <span className="text-[11px] text-indigo-400 font-mono">Peak load handled</span>
        </div>
      </div>

      {/* CognoDB Collections & Status Logs */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Server className="w-4 h-4 text-indigo-400" />
            <span>Active CognoDB Graph Collections</span>
          </h2>

          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono text-cyan-300">cognodb://collections/orders</span>
              <span className="text-slate-400 font-mono">1,420,500 Nodes</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono text-cyan-300">cognodb://collections/inventory</span>
              <span className="text-slate-400 font-mono">354,120 Nodes</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
              <span className="font-mono text-cyan-300">cognodb://collections/users</span>
              <span className="text-slate-400 font-mono">890,400 Nodes</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Recent Graph Event Stream</span>
          </h2>

          <div className="space-y-2 font-mono text-[11px]">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
              <span className="text-emerald-400">[CYPHER MATCH]</span>
              <span>Traversed 12 edges in 11.4ms</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
              <span className="text-indigo-400">[NODE UPSERT]</span>
              <span>Order #8942 committed</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 flex justify-between">
              <span className="text-cyan-400">[SYNC EVENT]</span>
              <span>Stock sync worker cycle completed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
