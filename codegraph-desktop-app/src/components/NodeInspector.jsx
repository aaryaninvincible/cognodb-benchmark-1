import React from 'react';
import { 
  X, 
  Terminal, 
  FileCode, 
  ArrowUpRight, 
  ArrowDownRight, 
  Database, 
  ShieldAlert, 
  Copy, 
  Check, 
  ExternalLink,
  Code2,
  Zap,
  Tag
} from 'lucide-react';

export default function NodeInspector({ 
  node, 
  onClose, 
  allEdges, 
  allNodes, 
  onSelectNode,
  onSimulateBlastRadius 
}) {
  const [copied, setCopied] = React.useState(false);

  if (!node) return null;

  // Find upstream (nodes that point to this node)
  const upstreamEdgeSources = allEdges.filter(e => e.target === node.id).map(e => e.source);
  const upstreamNodes = allNodes.filter(n => upstreamEdgeSources.includes(n.id));

  // Find downstream (nodes that this node points to)
  const downstreamEdgeTargets = allEdges.filter(e => e.source === node.id).map(e => e.target);
  const downstreamNodes = allNodes.filter(n => downstreamEdgeTargets.includes(n.id));

  const handleCopyPath = () => {
    navigator.clipboard.writeText(node.file);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="w-96 border-l border-slate-800/80 bg-slate-950/85 backdrop-blur-2xl flex flex-col justify-between z-30 select-none shadow-2xl h-full">
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-heading text-sm font-bold text-white tracking-tight">
              Node Inspector
            </h2>
            <p className="text-[11px] text-slate-400">Architecture Endpoint Details</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Drawer Body Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Node Headline */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
              {node.category}
            </span>
            {node.method && (
              <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md badge-${node.method.toLowerCase()}`}>
                {node.method}
              </span>
            )}
          </div>
          <h3 className="font-heading font-extrabold text-lg text-white mb-1">
            {node.label}
          </h3>
          <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2 overflow-hidden">
              <FileCode className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="truncate">{node.file}</span>
            </div>
            <button
              onClick={handleCopyPath}
              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Copy Path"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* Description */}
        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Overview
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
            {node.description}
          </p>
        </div>

        {/* Impact Meter / Blast Radius */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-slate-200">Change Blast Radius</span>
            </div>
            <span className={`font-mono text-xs font-bold ${
              node.blastRadius > 80 ? 'text-rose-400' : 'text-amber-400'
            }`}>
              {node.blastRadius}% Critical
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden mb-3">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                node.blastRadius > 80 ? 'bg-gradient-to-r from-amber-500 to-rose-500' : 'bg-gradient-to-r from-emerald-500 to-amber-500'
              }`}
              style={{ width: `${node.blastRadius}%` }}
            />
          </div>

          <button
            onClick={() => onSimulateBlastRadius(node)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Simulate Breaking Change Impact</span>
          </button>
        </div>

        {/* Request Schema (If API Endpoint) */}
        {node.requestSchema && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Payload Schema Definition
              </h4>
            </div>
            <pre className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-cyan-300 overflow-x-auto">
              {JSON.stringify(node.requestSchema, null, 2)}
            </pre>
          </div>
        )}

        {/* Upstream Callers */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Upstream Callers ({upstreamNodes.length})
            </h4>
          </div>
          <div className="space-y-1.5">
            {upstreamNodes.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No incoming upstream callers</p>
            ) : (
              upstreamNodes.map(up => (
                <button
                  key={up.id}
                  onClick={() => onSelectNode(up)}
                  className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800/80 text-left transition-colors"
                >
                  <span className="text-xs font-medium text-slate-200 truncate">{up.label}</span>
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    {up.category}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Downstream Dependencies */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ArrowDownRight className="w-3.5 h-3.5 text-purple-400" />
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Downstream Graph Dependencies ({downstreamNodes.length})
            </h4>
          </div>
          <div className="space-y-1.5">
            {downstreamNodes.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No downstream dependencies</p>
            ) : (
              downstreamNodes.map(down => (
                <button
                  key={down.id}
                  onClick={() => onSelectNode(down)}
                  className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800/80 text-left transition-colors"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <Database className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-200 truncate">{down.label}</span>
                  </div>
                  <span className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                    {down.category}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
