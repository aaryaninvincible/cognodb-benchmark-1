import React, { useState } from 'react';
import { PEOPLE_DIRECTORY } from '../data/talentData';
import { GitMerge, ArrowRight, Code2, ChevronDown, ChevronUp, ZoomIn, Maximize2 } from 'lucide-react';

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
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <select
          value={personA}
          onChange={(e) => setPersonA(e.target.value)}
          className="input-control"
          style={{ flex: 1 }}
        >
          {PEOPLE_DIRECTORY.map(p => (
            <option key={p.id} value={p.id}>{p.name} ({p.team})</option>
          ))}
        </select>

        <ArrowRight style={{ width: 20, height: 20, color: '#38bdf8', flexShrink: 0 }} />

        <select
          value={personB}
          onChange={(e) => setPersonB(e.target.value)}
          className="input-control"
          style={{ flex: 1 }}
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

        {/* Visual Graph Path Rendering */}
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${zoomLevel})`, transition: 'transform 0.2s ease' }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <line x1="320" y1="240" x2="480" y2="240" stroke="#4f46e5" strokeWidth="3" strokeDasharray="6 6" />
            <line x1="480" y1="240" x2="640" y2="240" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 6" />
          </svg>

          <div style={{ display: 'flex', alignItems: 'center', gap: 90, zIndex: 5 }}>
            {/* Person A Node */}
            <div style={{ background: '#131b2e', border: '2px solid #4f46e5', borderRadius: 16, padding: '12px 18px', textAlign: 'center', boxShadow: '0 0 20px rgba(79,70,229,0.4)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 50, background: '#4f46e5', color: '#ffffff', fontWeight: 800, margin: '0 auto 8px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {pAObj.initials}
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#ffffff' }}>{pAObj.name}</div>
              <div style={{ fontSize: 10, color: '#94a3b8' }}>{pAObj.team}</div>
            </div>

            {/* Connecting Project Node */}
            <div style={{ background: '#1a243b', border: '2px solid #fbbf24', borderRadius: 16, padding: '10px 16px', textAlign: 'center', boxShadow: '0 0 20px rgba(251,191,36,0.3)' }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: '#fbbf24', textTransform: 'uppercase' }}>Shared Project</span>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', marginTop: 2 }}>Atlas Graph Explorer</div>
            </div>

            {/* Person B Node */}
            <div style={{ background: '#131b2e', border: '2px solid #38bdf8', borderRadius: 16, padding: '12px 18px', textAlign: 'center', boxShadow: '0 0 20px rgba(56,189,248,0.4)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 50, background: '#0284c7', color: '#ffffff', fontWeight: 800, margin: '0 auto 8px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {pBObj.initials}
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#ffffff' }}>{pBObj.name}</div>
              <div style={{ fontSize: 10, color: '#94a3b8' }}>{pBObj.team}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Path Explanation */}
      <div className="content-card">
        <div className="card-title">Connection Traversal Path</div>
        <div style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, background: '#1a243b', padding: 14, borderRadius: 10, border: '1px solid rgba(255,255,255,0.05)' }}>
          <strong style={{ color: '#38bdf8' }}>{pAObj.name}</strong> collaborates directly with <strong style={{ color: '#fbbf24' }}>{pBObj.name}</strong> on the <em>Atlas Graph Explorer</em> project within <span style={{ color: '#a5b4fc' }}>Platform Engineering</span>.
        </div>

        {/* Expandable Cypher Query Toggle */}
        <div style={{ marginTop: 16 }}>
          <button
            onClick={() => setShowCypher(!showCypher)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'transparent', border: 'none', color: '#94a3b8', fontSize: 12, cursor: 'pointer', padding: '6px 0' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Code2 style={{ width: 14, height: 14, color: '#34d399' }} />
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
