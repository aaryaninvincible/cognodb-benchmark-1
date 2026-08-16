import React, { useRef, useEffect, useState, useCallback } from 'react';
import { 
  Terminal, 
  Cpu, 
  Database, 
  CloudLightning, 
  LayoutGrid, 
  ExternalLink,
  ShieldAlert,
  Zap
} from 'lucide-react';

export default function GraphCanvas({ 
  dataset, 
  nodeFilter, 
  graphLayout, 
  selectedNode, 
  onSelectNode,
  zoomLevel,
  highlightNodeId
}) {
  const containerRef = useRef(null);
  const [positions, setPositions] = useState({});
  const [draggingNode, setDraggingNode] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Filter nodes based on sidebar filter
  const filteredNodes = React.useMemo(() => {
    if (!dataset?.nodes) return [];
    if (nodeFilter === 'all') return dataset.nodes;
    return dataset.nodes.filter(n => n.type === nodeFilter);
  }, [dataset, nodeFilter]);

  const filteredNodeIds = React.useMemo(() => new Set(filteredNodes.map(n => n.id)), [filteredNodes]);

  const filteredEdges = React.useMemo(() => {
    if (!dataset?.edges) return [];
    return dataset.edges.filter(e => filteredNodeIds.has(e.source) && filteredNodeIds.has(e.target));
  }, [dataset, filteredNodeIds]);

  // Compute node layout positions
  const computePositions = useCallback(() => {
    if (!filteredNodes.length) return {};
    const width = 1000;
    const height = 650;
    const pos = {};

    if (graphLayout === 'tree' || graphLayout === 'cluster') {
      // Group nodes by layer/type
      const layers = { frontend: [], api: [], backend: [], database: [], external: [] };
      filteredNodes.forEach(node => {
        if (layers[node.type]) layers[node.type].push(node);
        else layers.backend.push(node);
      });

      const activeLayerKeys = Object.keys(layers).filter(k => layers[k].length > 0);
      const layerSpacing = width / (activeLayerKeys.length + 1);

      activeLayerKeys.forEach((key, lIdx) => {
        const nodesInLayer = layers[key];
        const x = layerSpacing * (lIdx + 1);
        const ySpacing = height / (nodesInLayer.length + 1);

        nodesInLayer.forEach((node, nIdx) => {
          pos[node.id] = {
            x: x,
            y: ySpacing * (nIdx + 1)
          };
        });
      });
    } else if (graphLayout === 'radial') {
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = 240;
      filteredNodes.forEach((node, idx) => {
        const angle = (idx / filteredNodes.length) * 2 * Math.PI;
        pos[node.id] = {
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle)
        };
      });
    } else {
      // Force directed simulation layout positions initialization
      const centerX = width / 2;
      const centerY = height / 2;
      filteredNodes.forEach((node, idx) => {
        const angle = (idx / filteredNodes.length) * 2 * Math.PI;
        const dist = 180 + (idx % 3) * 60;
        pos[node.id] = {
          x: centerX + dist * Math.cos(angle),
          y: centerY + dist * Math.sin(angle)
        };
      });
    }

    return pos;
  }, [filteredNodes, graphLayout]);

  useEffect(() => {
    setPositions(computePositions());
  }, [computePositions]);

  // Handle Dragging
  const handleMouseDown = (e, nodeId) => {
    e.stopPropagation();
    const nodePos = positions[nodeId];
    if (!nodePos) return;
    setDraggingNode(nodeId);
    setDragOffset({
      x: e.clientX - nodePos.x,
      y: e.clientY - nodePos.y
    });
  };

  const handleMouseMove = (e) => {
    if (!draggingNode) return;
    setPositions(prev => ({
      ...prev,
      [draggingNode]: {
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      }
    }));
  };

  const handleMouseUp = () => {
    setDraggingNode(null);
  };

  // Node Color Utilities
  const getNodeColor = (type) => {
    switch (type) {
      case 'frontend':
        return {
          border: 'border-cyan-400/60',
          bg: 'bg-slate-900/90',
          text: 'text-cyan-400',
          glow: 'shadow-[0_0_25px_rgba(56,189,248,0.35)]',
          badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
        };
      case 'api':
        return {
          border: 'border-emerald-400/60',
          bg: 'bg-slate-900/90',
          text: 'text-emerald-400',
          glow: 'shadow-[0_0_25px_rgba(52,211,153,0.35)]',
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
        };
      case 'backend':
        return {
          border: 'border-amber-400/60',
          bg: 'bg-slate-900/90',
          text: 'text-amber-400',
          glow: 'shadow-[0_0_25px_rgba(251,191,36,0.35)]',
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
        };
      case 'database':
        return {
          border: 'border-purple-400/60',
          bg: 'bg-slate-900/90',
          text: 'text-purple-400',
          glow: 'shadow-[0_0_25px_rgba(192,132,252,0.35)]',
          badge: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
        };
      default:
        return {
          border: 'border-rose-400/60',
          bg: 'bg-slate-900/90',
          text: 'text-rose-400',
          glow: 'shadow-[0_0_25px_rgba(244,63,94,0.35)]',
          badge: 'bg-rose-500/10 text-rose-400 border-rose-500/30'
        };
    }
  };

  const getNodeIcon = (type) => {
    switch (type) {
      case 'frontend': return LayoutGrid;
      case 'api': return Terminal;
      case 'backend': return Cpu;
      case 'database': return Database;
      default: return CloudLightning;
    }
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      className="relative flex-1 w-full h-full bg-grid-pattern overflow-hidden select-none bg-slate-950"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* SVG Canvas for Edge Dependencies */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
      >
        <defs>
          <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {filteredEdges.map((edge, idx) => {
          const sPos = positions[edge.source];
          const tPos = positions[edge.target];
          if (!sPos || !tPos) return null;

          const isEdgeHighlighted = selectedNode && (selectedNode.id === edge.source || selectedNode.id === edge.target);

          // Curved path calculation
          const dx = tPos.x - sPos.x;
          const dy = tPos.y - sPos.y;
          const cx1 = sPos.x + dx * 0.5;
          const cy1 = sPos.y;
          const cx2 = sPos.x + dx * 0.5;
          const cy2 = tPos.y;

          const pathData = `M ${sPos.x} ${sPos.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${tPos.x} ${tPos.y}`;
          const midX = (sPos.x + tPos.x) / 2;
          const midY = (sPos.y + tPos.y) / 2;

          return (
            <g key={`${edge.source}-${edge.target}-${idx}`}>
              {/* Main Line */}
              <path
                d={pathData}
                fill="none"
                stroke={isEdgeHighlighted ? '#38bdf8' : '#334155'}
                strokeWidth={isEdgeHighlighted ? 2.5 : 1.5}
                strokeDasharray={isEdgeHighlighted ? '6 6' : 'none'}
                className={isEdgeHighlighted ? 'edge-flow-line' : ''}
              />

              {/* Edge Label Badge */}
              {edge.label && (
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-45"
                    y="-10"
                    width="90"
                    height="20"
                    rx="6"
                    fill="#0f172a"
                    stroke={isEdgeHighlighted ? '#38bdf8' : '#1e293b'}
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill={isEdgeHighlighted ? '#38bdf8' : '#94a3b8'}
                    fontSize="9"
                    fontFamily="Inter"
                    fontWeight="500"
                  >
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>

      {/* HTML Nodes Container */}
      <div 
        className="absolute inset-0 w-full h-full z-10 pointer-events-auto"
        style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
      >
        {filteredNodes.map((node) => {
          const pos = positions[node.id] || { x: 400, y: 300 };
          const colors = getNodeColor(node.type);
          const Icon = getNodeIcon(node.type);
          const isSelected = selectedNode?.id === node.id;
          const isHighlighted = highlightNodeId === node.id;

          return (
            <div
              key={node.id}
              onMouseDown={(e) => handleMouseDown(e, node.id)}
              onClick={() => onSelectNode(node)}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                transform: 'translate(-50%, -50%)'
              }}
              className={`absolute cursor-grab active:cursor-grabbing transition-all duration-150 ${
                isSelected ? 'z-30 scale-105' : 'z-20 hover:scale-105'
              }`}
            >
              <div 
                className={`w-64 p-3.5 rounded-2xl ${colors.bg} backdrop-blur-xl border ${
                  isSelected ? 'border-indigo-400 ring-2 ring-indigo-500/50 ' + colors.glow : colors.border
                } ${isHighlighted ? 'ring-4 ring-cyan-400 animate-pulse' : ''} transition-all shadow-xl`}
              >
                {/* Node Top Header */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg bg-slate-800/80 border border-slate-700 ${colors.text}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${colors.badge}`}>
                      {node.category}
                    </span>
                  </div>

                  {node.method && (
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md badge-${node.method.toLowerCase()}`}>
                      {node.method}
                    </span>
                  )}
                </div>

                {/* Node Title & File Path */}
                <h3 className="font-heading font-bold text-sm text-white tracking-tight truncate">
                  {node.label}
                </h3>
                <p className="text-[11px] font-mono text-slate-400 truncate mb-2.5">
                  {node.file}
                </p>

                {/* Node Stats / Blast Radius Meter */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[11px]">Impact Score:</span>
                  </div>
                  <span className={`font-mono text-xs font-bold ${
                    node.blastRadius > 80 ? 'text-rose-400' : node.blastRadius > 50 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {node.blastRadius}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
