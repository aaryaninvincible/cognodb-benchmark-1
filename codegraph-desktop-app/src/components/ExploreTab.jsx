import React, { useState } from 'react';
import { TEAMS } from '../data/talentData';
import { ZoomIn, Maximize2 } from 'lucide-react';

export default function ExploreTab() {
  const [selectedTeamFilter, setSelectedTeamFilter] = useState('all');
  const [zoomLevel, setZoomLevel] = useState(1);

  const graphNodes = [
    { id: 1, label: "Aanya Mehta", type: "person", team: "Platform Engineering", x: 440, y: 140 },
    { id: 2, label: "Ben Thompson", type: "person", team: "Platform Engineering", x: 340, y: 220 },
    { id: 3, label: "Atlas Graph Explorer", type: "project", team: "Platform Engineering", x: 400, y: 180 },
    { id: 4, label: "Elena Petrova", type: "person", team: "Data & ML", x: 560, y: 160 },
    { id: 5, label: "Compass Recommendations", type: "project", team: "Data & ML", x: 510, y: 240 },
    { id: 6, label: "Arin Kapoor", type: "person", team: "Mobile", x: 240, y: 280 },
    { id: 7, label: "Beacon Mobile", type: "project", team: "Mobile", x: 280, y: 340 },
    { id: 8, label: "Sara Okafor", type: "person", team: "DevOps & Cloud", x: 580, y: 300 },
    { id: 9, label: "Jin Park", type: "person", team: "DevOps & Cloud", x: 640, y: 220 },
    { id: 10, label: "Harbor Reliability", type: "project", team: "Platform Engineering", x: 540, y: 340 }
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="banner-card">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div className="banner-eyebrow">NETWORK EXPLORER</div>
            <h1 className="banner-title">Explore the organization like a live graph, not a table.</h1>
            <p className="banner-subtitle">
              Drag nodes, zoom into clusters, and filter by team to understand how people, projects, and mentorship shape collaboration.
            </p>
          </div>

          {/* Network Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            <div style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: 10, textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>32</div>
              <div style={{ fontSize: 10, color: '#64748b' }}>nodes</div>
            </div>
            <div style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: 10, textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>50</div>
              <div style={{ fontSize: 10, color: '#64748b' }}>relationships</div>
            </div>
            <div style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: 10, textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>18</div>
              <div style={{ fontSize: 10, color: '#64748b' }}>people</div>
            </div>
            <div style={{ background: '#f8fafc', padding: '8px 12px', borderRadius: 10, textAlign: 'center', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>8</div>
              <div style={{ fontSize: 10, color: '#64748b' }}>projects</div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Graph Canvas Container */}
      <div className="content-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div>
            <div className="card-title">Live graph canvas</div>
            <div className="card-subtitle">Force-directed, draggable, zoomable, and responsive to the panel width.</div>
          </div>

          <select
            value={selectedTeamFilter}
            onChange={(e) => setSelectedTeamFilter(e.target.value)}
            className="input-control"
            style={{ width: 'auto', minWidth: 180 }}
          >
            <option value="all">Whole organization</option>
            {TEAMS.map((t, idx) => (
              <option key={idx} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Interactive Graph Display */}
        <div className="graph-canvas-container">
          <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ fontSize: 11, background: '#ffffff', color: '#0f172a', padding: '4px 10px', borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                Drag nodes
              </span>
              <span style={{ fontSize: 11, background: '#ffffff', color: '#0f172a', padding: '4px 10px', borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                Scroll to zoom
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => setZoomLevel(prev => Math.min(prev + 0.2, 2))} style={{ background: '#ffffff', border: '1px solid #e2e8f0', color: '#0f172a', padding: '4px 8px', borderRadius: 8, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                <ZoomIn style={{ width: 12, height: 12 }} /> Zoom
              </button>
              <button onClick={() => setZoomLevel(1)} style={{ background: '#ffffff', border: '1px solid #e2e8f0', color: '#0f172a', padding: '4px 8px', borderRadius: 8, fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Maximize2 style={{ width: 12, height: 12 }} /> Fit
              </button>
            </div>
          </div>

          <div style={{ width: '100%', height: '100%', transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease', position: 'relative' }}>
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <line x1="440" y1="140" x2="400" y2="180" stroke="#4f46e5" strokeWidth="2" />
              <line x1="340" y1="220" x2="400" y2="180" stroke="#4f46e5" strokeWidth="2" />
              <line x1="440" y1="140" x2="560" y2="160" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="560" y1="160" x2="510" y2="240" stroke="#059669" strokeWidth="2" />
              <line x1="240" y1="280" x2="280" y2="340" stroke="#e11d48" strokeWidth="2" />
              <line x1="580" y1="300" x2="540" y2="340" stroke="#d97706" strokeWidth="2" />
              <line x1="640" y1="220" x2="540" y2="340" stroke="#d97706" strokeWidth="2" />
            </svg>

            {graphNodes.map(node => (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  left: `${node.x}px`,
                  top: `${node.y}px`,
                  transform: 'translate(-50%, -50%)',
                  background: '#ffffff',
                  border: node.type === 'person' ? '2px solid #0284c7' : '2px solid #d97706',
                  borderRadius: 12,
                  padding: '6px 12px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
                  cursor: 'grab'
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: '#0f172a', whiteSpace: 'nowrap' }}>{node.label}</div>
                <div style={{ fontSize: 9, color: '#64748b' }}>{node.team}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
