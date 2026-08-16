import React, { useState } from 'react';
import { PEOPLE_DIRECTORY } from '../data/talentData';
import { ArrowRight, Code2, ChevronDown, ChevronUp, ZoomIn, Maximize2 } from 'lucide-react';

export default function ConnectTab() {
  const [personA, setPersonA] = useState(PEOPLE_DIRECTORY[0].id);
  const [personB, setPersonB] = useState(PEOPLE_DIRECTORY[2].id);
  const [showCypher, setShowCypher] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const pAObj = PEOPLE_DIRECTORY.find(p => p.id === personA) || PEOPLE_DIRECTORY[0];
  const pBObj = PEOPLE_DIRECTORY.find(p => p.id === personB) || PEOPLE_DIRECTORY[2];

  const cypherPathQuery = `MATCH (a:Person {id: "${pAObj.id}"}), (b:Person {id: "${pBObj.id}"})\nMATCH p = shortestPath((a)-[:WORKS_ON|COLLABORATES|HAS_SKILL*..5]-(b))\nRETURN p, length(p) AS distance;`;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="banner-card">
        <div className="banner-eyebrow">SHORTEST PATH</div>
        <h1 className="banner-title">Explain how two people are connected.</h1>
      </div>

      {/* Select Persons Controls Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 12, alignItems: 'center' }}>
        <select
          value={personA}
          onChange={(e) => setPersonA(e.target.value)}
          className="input-control"
        >
          {PEOPLE_DIRECTORY.map(p => (
            <option key={p.id} value={p.id}>{p.name} ({p.team})</option>
          ))}
        </select>

        <ArrowRight style={{ width: 20, height: 20, color: '#4f46e5', justifySelf: 'center' }} />

        <select
          value={personB}
          onChange={(e) => setPersonB(e.target.value)}
          className="input-control"
        >
          {PEOPLE_DIRECTORY.map(p => (
            <option key={p.id} value={p.id}>{p.name} ({p.team})</option>
          ))}
        </select>
      </div>

      {/* Interactive Path Graph Canvas Container */}
      <div className="graph-canvas-container">
        {/* Canvas Toolbar Controls */}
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

        {/* Visual Graph Path Rendering */}
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease' }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <line x1="280" y1="200" x2="440" y2="200" stroke="#4f46e5" strokeWidth="3" strokeDasharray="6 6" />
            <line x1="440" y1="200" x2="600" y2="200" stroke="#0284c7" strokeWidth="3" strokeDasharray="6 6" />
          </svg>

          <div style={{ display: 'flex', alignItems: 'center', gap: 60, zIndex: 5 }}>
            {/* Person A Node */}
            <div style={{ background: '#ffffff', border: '2px solid #4f46e5', borderRadius: 16, padding: '12px 18px', textAlign: 'center', boxShadow: '0 4px 14px rgba(79,70,229,0.15)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 50, background: '#4f46e5', color: '#ffffff', fontWeight: 800, margin: '0 auto 8px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {pAObj.initials}
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>{pAObj.name}</div>
              <div style={{ fontSize: 10, color: '#64748b' }}>{pAObj.team}</div>
            </div>

            {/* Connecting Project Node */}
            <div style={{ background: '#fffbeb', border: '2px solid #fde68a', borderRadius: 16, padding: '10px 16px', textAlign: 'center', boxShadow: '0 4px 14px rgba(217,119,6,0.1)' }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: '#b45309', textTransform: 'uppercase' }}>Shared Project</span>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginTop: 2 }}>Atlas Graph Explorer</div>
            </div>

            {/* Person B Node */}
            <div style={{ background: '#ffffff', border: '2px solid #0284c7', borderRadius: 16, padding: '12px 18px', textAlign: 'center', boxShadow: '0 4px 14px rgba(2,132,199,0.15)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 50, background: '#0284c7', color: '#ffffff', fontWeight: 800, margin: '0 auto 8px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {pBObj.initials}
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>{pBObj.name}</div>
              <div style={{ fontSize: 10, color: '#64748b' }}>{pBObj.team}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Path Explanation */}
      <div className="content-card">
        <div className="card-title">Connection Traversal Path</div>
        <div style={{ fontSize: 13, color: '#334155', lineHeight: 1.6, background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
          <strong style={{ color: '#0284c7' }}>{pAObj.name}</strong> collaborates directly with <strong style={{ color: '#d97706' }}>{pBObj.name}</strong> on the <em>Atlas Graph Explorer</em> project within <span style={{ color: '#4f46e5' }}>Platform Engineering</span>.
        </div>

        {/* Expandable Cypher Query Toggle */}
        <div style={{ marginTop: 16 }}>
          <button
            onClick={() => setShowCypher(!showCypher)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'transparent', border: 'none', color: '#64748b', fontSize: 12, cursor: 'pointer', padding: '6px 0' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Code2 style={{ width: 14, height: 14, color: '#059669' }} />
              <span>Cypher powering shortest path</span>
            </div>
            {showCypher ? <ChevronUp style={{ width: 14, height: 14 }} /> : <ChevronDown style={{ width: 14, height: 14 }} />}
          </button>

          {showCypher && (
            <pre className="cypher-block">
              {cypherPathQuery}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
