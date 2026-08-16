import React from 'react';
import { 
  Filter, 
  LayoutGrid, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Globe, 
  Terminal, 
  Cpu, 
  Database, 
  CloudLightning,
  Sparkles
} from 'lucide-react';

export default function SidebarNav({ 
  nodeFilter, 
  setNodeFilter, 
  graphLayout, 
  setGraphLayout, 
  onZoomIn, 
  onZoomOut, 
  onResetZoom,
  nodeCounts 
}) {
  const categories = [
    { id: 'all', name: 'All Architecture', icon: Globe, count: nodeCounts.all, color: 'text-slate-200' },
    { id: 'frontend', name: 'Frontend Components', icon: LayoutGrid, count: nodeCounts.frontend, color: 'text-cyan-400' },
    { id: 'api', name: 'API Endpoints', icon: Terminal, count: nodeCounts.api, color: 'text-emerald-400' },
    { id: 'backend', name: 'Backend Services', icon: Cpu, count: nodeCounts.backend, color: 'text-amber-400' },
    { id: 'database', name: 'CognoDB Collections', icon: Database, count: nodeCounts.database, color: 'text-purple-400' },
    { id: 'external', name: 'External Services', icon: CloudLightning, count: nodeCounts.external, color: 'text-rose-400' }
  ];

  const layouts = [
    { id: 'force', label: 'Force Directed' },
    { id: 'tree', label: 'Hierarchical Tree' },
    { id: 'radial', label: 'Radial Graph' },
    { id: 'cluster', label: 'Layered Cluster' }
  ];

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-slate-950/70 backdrop-blur-md flex flex-col justify-between p-3.5 z-20 select-none">
      <div className="space-y-5 overflow-y-auto">
        {/* Node Filters Section */}
        <div>
          <div className="flex items-center gap-2 px-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5 text-indigo-400" />
            <span>Filter Nodes</span>
          </div>
          <div className="space-y-1">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = nodeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setNodeFilter(cat.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 border border-indigo-500/40 text-white font-semibold shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${cat.color}`} />
                    <span>{cat.name}</span>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-indigo-500/30 text-indigo-200' : 'bg-slate-800/80 text-slate-400'
                  }`}>
                    {cat.count || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Layout Selector Section */}
        <div>
          <div className="flex items-center gap-2 px-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <LayoutGrid className="w-3.5 h-3.5 text-indigo-400" />
            <span>Graph Layout</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {layouts.map((l) => (
              <button
                key={l.id}
                onClick={() => setGraphLayout(l.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all text-center ${
                  graphLayout === l.id
                    ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div>
          <div className="flex items-center gap-2 px-2 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Architecture Legend</span>
          </div>
          <div className="space-y-1.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/60 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]"></span>
              <span className="text-slate-300 font-sans">Frontend Component</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></span>
              <span className="text-slate-300 font-sans">REST / gRPC API</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"></span>
              <span className="text-slate-300 font-sans">Backend Controller</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.6)]"></span>
              <span className="text-slate-300 font-sans">CognoDB Collection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Canvas Zoom Controls Footer */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <span className="text-[11px] text-slate-400 font-mono">Controls</span>
        <div className="flex items-center gap-1">
          <button
            onClick={onZoomIn}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onZoomOut}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onResetZoom}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
