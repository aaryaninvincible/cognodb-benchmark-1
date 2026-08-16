import React, { useState } from 'react';
import { TEAMS } from '../data/talentData';
import { Network, ZoomIn, Maximize2, Layers } from 'lucide-react';

export default function ExploreTab() {
  const [selectedTeamFilter, setSelectedTeamFilter] = useState('all');
  const [zoomLevel, setZoomLevel] = useState(1);

  // Nodes representation for live org network graph canvas
  const graphNodes = [
    { id: 1, label: "Aanya Mehta", type: "person", team: "Platform Engineering", x: 480, y: 160 },
    { id: 2, label: "Ben Thompson", type: "person", team: "Platform Engineering", x: 380, y: 260 },
    { id: 3, label: "Atlas Graph Explorer", type: "project", team: "Platform Engineering", x: 440, y: 200 },
    { id: 4, label: "Elena Petrova", type: "person", team: "Data & ML", x: 600, y: 180 },
    { id: 5, label: "Compass Recommendations", type: "project", team: "Data & ML", x: 550, y: 280 },
    { id: 6, label: "Arin Kapoor", type: "person", team: "Mobile", x: 280, y: 320 },
    { id: 7, label: "Beacon Mobile", type: "project", team: "Mobile", x: 320, y: 380 },
    { id: 8, label: "Sara Okafor", type: "person", team: "DevOps & Cloud", x: 620, y: 340 },
    { id: 9, label: "Jin Park", type: "person", team: "DevOps & Cloud", x: 680, y: 260 },
    { id: 10, label: "Harbor Reliability", type: "project", team: "Platform Engineering", x: 580, y: 380 }
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="banner-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="banner-eyebrow">NETWORK EXPLORER</div>
            <h1 className="banner-title">Explore the organization like a live graph, not a table.</h1>
            <p className="banner-subtitle">
              Drag nodes, zoom into clusters, and filter by team to understand how people, projects, and mentorship shape collaboration.
            </p>
          </div>

          {/* Network Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, flexShrink: 0 }}>
            <div style={{ background: '#1a243b', padding: '8px 14px', borderRadius: 10, textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#ffffff' }}>32</div>
              <div style={{ fontSize: 10, color: '#94a3b8' }}>nodes</div>
            </div>
            <div style={{ background: '#1a243b', padding: '8px 14px', borderRadius: 10, textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#ffffff' }}>50</div>
              <div style={{ fontSize: 10, color: '#94a3b8' }}>relationships</div>
            </div>
            <div style={{ background: '#1a243b', padding: '8px 14px', borderRadius: 10, textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#ffffff' }}>18</div>
              <div style={{ fontSize: 10, color: '#94a3b8' }}>people</div>
            </div>
            <div style={{ background: '#1a243b', padding: '8px 14px', borderRadius: 10, textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#ffffff' }}>8</div>
              <div style={{ fontSize: 10, color: '#94a3b8' }}>projects</div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Graph Canvas Container */}
      <div className="content-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div className="card-title">Live graph canvas</div>
            <div className="card-subtitle">Force-directed, draggable, zoomable, and responsive to the panel width.</div>
          </div>

          <select
            value={selectedTeamFilter}
            onChange={(e) => setSelectedTeamFilter(e.target.value)}
            className="input-control"
            style={{ width: 180 }}
          >
            <option value="all">Whole organization</option>
            {TEAMS.map((t, idx) => (
              <option key={idx} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Interactive Graph Display */}
        <div className="graph-canvas-container" style={{ height: 500 }}>
          <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ fontSize: 11, background: 'rgba(255,255,255,0.1)', color: '#ffffff', padding: '4px 10px', borderRadius: 8, backdropFilter: 'blur(8px)' }}>
                Drag nodes
              </span>
              <span style={{ fontSize: 11, background: 'rgba(255,255,255,0.1)', color: '#ffffff', padding: '4px 10px', borderRadius: 8, backdropFilter: 'blur(8px)' }}>
                Scroll to zoom
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setZoomLevel(prev => Math.min(prev + 0.2, 2))} style={{ background: '#1a243b', border: '1px solid rgba(255,255,255,0.1)', color: '#ffffff', padding: '4px 8px', borderRadius: 8, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                <ZoomIn style={{ width: 12, height: 12 }} /> Zoom
              </button>
              <button onClick={() => setZoomLevel(1)} style={{ background: '#1a243b', border: '1px solid rgba(255,255,255,0.1)', color: '#ffffff', padding: '4px 8px', borderRadius: 8, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Maximize2 style={{ width: 12, height: 12 }} /> Fit
              </button>
            </div>
          </div>

          <div style={{ width: '100%', height: '100%', transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease', position: 'relative' }}>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <line x1="480" y1="160" x2="440" y2="200" stroke="#4f46e5" strokeWidth="2" />
              <line x1="380" y1="260" x2="440" y2="200" stroke="#4f46e5" strokeWidth="2" />
              <line x1="480" y1="160" x2="600" y2="180" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="600" y1="180" x2="550" y2="280" stroke="#10b981" strokeWidth="2" />
              <line x1="280" y1="320" x2="320" y2="380" stroke="#f43f5e" strokeWidth="2" />
              <line x1="620" y1="340" x2="580" y2="380" stroke="#fbbf24" strokeWidth="2" />
              <line x1="680" y1="260" x2="580" y2="380" stroke="#fbbf24" strokeWidth="2" />
            </svg>

            {graphNodes.map(node => (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  left: `${node.x}px`,
                  top: `${node.y}px`,
                  transform: 'translate(-50%, -50%)',
                  background: node.type === 'person' ? '#131b2e' : '#1a243b',
                  border: node.type === 'person' ? '2px solid #38bdf8' : '2px solid #fbbf24',
                  borderRadius: 12,
                  padding: '6px 12px',
                  boxShadow: node.type === 'person' ? '0 0 14px rgba(56,189,248,0.3)' : '0 0 14px rgba(251,191,36,0.3)',
                  cursor: 'grab'
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: '#ffffff', whiteSpace: 'nowrap' }}>{node.label}</div>
                <div style={{ fontSize: 9, color: '#94a3b8' }}>{node.team}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
