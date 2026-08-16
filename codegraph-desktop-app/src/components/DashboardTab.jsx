import React, { useState, useRef, useEffect } from 'react';
import { Search, Users, Shield, Sparkles, Briefcase, GitMerge, ArrowRight, User } from 'lucide-react';
import { METRICS, PEOPLE_DIRECTORY, SKILLS_LIST, BRIDGES_DATA } from '../data/talentData';

export default function DashboardTab({ onSelectPerson }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsAutocompleteOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter search matches
  const matchedPeople = PEOPLE_DIRECTORY.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const matchedSkills = SKILLS_LIST.filter(s => 
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="banner-card">
        <div className="banner-eyebrow">GRAPH-POWERED TALENT OPERATIONS</div>
        <h1 className="banner-title">Find the right people through the relationships around them.</h1>
        <p className="banner-subtitle">
          TalentGraph maps people, skills, teams, projects, and mentorship so staffing and collaboration questions become graph traversals instead of spreadsheet archaeology.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="metrics-row">
        <div className="metric-card">
          <div className="metric-label"><Users style={{ width: 14, height: 14 }} /> People</div>
          <div className="metric-value">{METRICS.peopleCount}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label"><Shield style={{ width: 14, height: 14 }} /> Teams</div>
          <div className="metric-value">{METRICS.teamsCount}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label"><Sparkles style={{ width: 14, height: 14 }} /> Skills</div>
          <div className="metric-value">{METRICS.skillsCount}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label"><Briefcase style={{ width: 14, height: 14 }} /> Projects</div>
          <div className="metric-value">{METRICS.projectsCount}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label"><GitMerge style={{ width: 14, height: 14 }} /> Relationships</div>
          <div className="metric-value">{METRICS.relationshipsCount}</div>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="content-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: 12 }}>
          <div>
            <div className="card-title">Search the graph</div>
            <div className="card-subtitle">Search people, projects, and skills from one place.</div>
          </div>
        </div>

        <div ref={searchRef} style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: '#1a243b', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)' }}>
            <Search style={{ width: 18, height: 18, color: '#64748b' }} />
            <input
              type="text"
              value={searchTerm}
              onFocus={() => setIsAutocompleteOpen(true)}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsAutocompleteOpen(true);
              }}
              placeholder="Try React, Security, Orbit..."
              style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#ffffff', fontSize: 14 }}
            />
          </div>

          {/* Autocomplete Dropdown */}
          {isAutocompleteOpen && searchTerm.trim().length > 0 && (
            <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 8, background: '#131b2e', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, boxShadow: '0 12px 32px rgba(0,0,0,0.5)', zIndex: 100, maxHeight: 300, overflowY: 'auto' }}>
              <div style={{ padding: '8px 14px', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                People Matches ({matchedPeople.length})
              </div>
              {matchedPeople.map(p => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectPerson(p);
                    setIsAutocompleteOpen(false);
                  }}
                  style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyBetween: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: '#94a3b8' }}>{p.role} • {p.team}</div>
                  </div>
                  <ArrowRight style={{ width: 14, height: 14, color: '#38bdf8' }} />
                </div>
              ))}

              <div style={{ padding: '8px 14px', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                Skill Tags ({matchedSkills.length})
              </div>
              <div style={{ padding: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {matchedSkills.map((s, idx) => (
                  <span key={idx} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Who Bridges Teams? Section */}
      <div className="content-card">
        <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <GitMerge style={{ width: 18, height: 18, color: '#38bdf8' }} />
          <span>Who bridges teams?</span>
        </div>
        <div className="card-subtitle">People connecting otherwise separate teams through shared project work.</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {BRIDGES_DATA.map((b, idx) => (
            <div key={idx} style={{ background: '#1a243b', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: 16 }}>
              <div style={{ display: 'flex', itemsCenter: 'center', gap: 10, marginBottom: 10 }}>
                <div className="item-initials-badge">
                  {b.person.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>{b.person}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{b.team}</div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 6 }}>Bridges Departments:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                {b.bridges.map((dept, dIdx) => (
                  <span key={dIdx} style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 4, background: 'rgba(99, 102, 241, 0.15)', color: '#a5b4fc', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                    {dept}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: 11, color: '#94a3b8' }}>Projects: {b.sharedProjects.join(', ')}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
