import React, { useState } from 'react';
import { 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  ShieldAlert, 
  Terminal, 
  FileCode, 
  Sparkles,
  RefreshCw
} from 'lucide-react';

export default function BlastRadiusView({ dataset, selectedNode, onSelectNode }) {
  const [targetNodeId, setTargetNodeId] = useState(selectedNode?.id || dataset?.nodes?.[3]?.id || 'api-checkout');
  const [changeType, setChangeType] = useState('breaking_schema');

  const targetNode = dataset?.nodes?.find(n => n.id === targetNodeId);

  // Calculate affected nodes based on target node edges
  const affectedEdges = dataset?.edges?.filter(e => e.source === targetNodeId || e.target === targetNodeId) || [];
  const affectedNodeIds = new Set(affectedEdges.flatMap(e => [e.source, e.target]));
  const affectedNodes = dataset?.nodes?.filter(n => affectedNodeIds.has(n.id) && n.id !== targetNodeId) || [];

  return (
    <div className="flex-1 p-6 bg-slate-950 overflow-y-auto select-none">
      {/* View Header */}
      <div className="max-w-5xl mx-auto mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-extrabold text-white tracking-tight">
              Code Impact & Blast Radius Visualizer
            </h1>
            <p className="text-sm text-slate-400">
              Understand what breaks across frontend UI, microservices, and CognoDB graph before deploying code changes.
            </p>
          </div>
        </div>
      </div>

      {/* Simulator Controls Card */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span>Select Target Endpoint / Component</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Target Component:</label>
              <select
                value={targetNodeId}
                onChange={(e) => setTargetNodeId(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500 font-mono"
              >
                {dataset?.nodes?.map(node => (
                  <option key={node.id} value={node.id}>
                    {node.label} ({node.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">Simulated Code Change:</label>
              <select
                value={changeType}
                onChange={(e) => setChangeType(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
              >
                <option value="breaking_schema">Breaking Schema Change (Renamed Payload Key)</option>
                <option value="deprecated_method">Deprecated Method Signature</option>
                <option value="latency_spike">CognoDB Latency & Lock Timeout</option>
                <option value="auth_failure">JWT Permission Scope Violation</option>
              </select>
            </div>
          </div>
        </div>

        {/* Impact Summary Pill */}
        <div className="p-5 rounded-2xl bg-gradient-to-tr from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-amber-400">Blast Radius Score</span>
              <ShieldAlert className="w-5 h-5 text-amber-400" />
            </div>
            <div className="text-4xl font-heading font-extrabold text-white mb-1">
              {targetNode?.blastRadius || 85}%
            </div>
            <p className="text-xs text-slate-400">
              {affectedNodes.length} Downstream & Upstream components directly vulnerable.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">Deploy Risk Level:</span>
            <span className="text-rose-400 font-bold uppercase tracking-wider">High Risk</span>
          </div>
        </div>
      </div>

      {/* Affected Impact Flow Tree */}
      <div className="max-w-5xl mx-auto space-y-4">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <span>Vulnerable Dependency Cascade ({affectedNodes.length})</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {affectedNodes.map(node => (
            <div 
              key={node.id}
              onClick={() => onSelectNode(node)}
              className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-rose-500/30 transition-all cursor-pointer space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <h3 className="font-heading font-bold text-sm text-white group-hover:text-cyan-400 transition-colors">
                    {node.label}
                  </h3>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  CRITICAL FAIL
                </span>
              </div>

              <p className="text-xs text-slate-400 font-mono truncate">
                {node.file}
              </p>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Category: {node.category}</span>
                <span className="text-cyan-400 font-medium group-hover:underline flex items-center gap-1">
                  Inspect <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
