import React, { useState } from 'react';
import { PROJECTS_DIRECTORY, TEAMS } from '../data/talentData';
import { Sparkles, AlertTriangle, Code2, ChevronDown, ChevronUp, Users } from 'lucide-react';

export default function ProjectsTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedProject, setSelectedProject] = useState(PROJECTS_DIRECTORY[0]);
  const [showCypher, setShowCypher] = useState(false);

  const filteredProjects = PROJECTS_DIRECTORY.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTeam = selectedTeam === 'all' || p.team === selectedTeam;
    const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;
    return matchesSearch && matchesTeam && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="banner-card">
        <div className="banner-eyebrow">STAFFING</div>
        <h1 className="banner-title">Spot project skill gaps and recommended candidates.</h1>
      </div>

      {/* Filters Row */}
      <div className="filters-grid">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search projects..."
          className="input-control"
        />
        <select
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
          className="input-control"
        >
          <option value="all">All teams</option>
          {TEAMS.map((t, idx) => (
            <option key={idx} value={t}>{t}</option>
          ))}
        </select>
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="input-control"
        >
          <option value="all">Any status</option>
          <option value="planning">planning</option>
          <option value="active">active</option>
          <option value="completed">completed</option>
        </select>
      </div>

      {/* 2-Column Split Workspace */}
      <div className="split-workspace">
        {/* Left Column: Projects Directory */}
        <div className="content-card">
          <div className="card-title" style={{ marginBottom: 16 }}>Projects</div>
          <div>
            {filteredProjects.map(p => {
              const isSelected = selectedProject?.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProject(p)}
                  className={`list-item-card ${isSelected ? 'selected' : ''}`}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span>{p.title}</span>
                      <span className={p.status === 'planning' ? 'status-badge-planning' : 'status-badge-active'}>
                        {p.status}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{p.team}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Project Inspector */}
        <div className="content-card">
          {selectedProject ? (
            <div className="space-y-5">
              {/* Header */}
              <div style={{ paddingBottom: 16, borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: 6 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a' }}>{selectedProject.title}</h2>
                  <span className={selectedProject.status === 'planning' ? 'status-badge-planning' : 'status-badge-active'}>
                    {selectedProject.status}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#4f46e5', fontWeight: 600, marginBottom: 8 }}>{selectedProject.team}</div>
                <p style={{ fontSize: 12, color: '#334155', lineHeight: 1.5, background: '#f8fafc', padding: 12, borderRadius: 10, border: '1px solid #e2e8f0' }}>
                  {selectedProject.description}
                </p>
              </div>

              {/* Required Skills */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles style={{ width: 14, height: 14, color: '#0284c7' }} />
                  <span>Required Skills</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {selectedProject.requiredSkills.map((sk, idx) => (
                    <span key={idx} className="skill-tag">{sk}</span>
                  ))}
                </div>
              </div>

              {/* Current Team Members */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Users style={{ width: 14, height: 14, color: '#059669' }} />
                  <span>Assigned Team Members</span>
                </div>
                <div className="space-y-2">
                  {selectedProject.teamMembers.map((tm, idx) => (
                    <div key={idx} style={{ background: '#f8fafc', padding: 10, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{tm.name}</span>
                      <span style={{ fontSize: 11, color: '#4338ca' }}>{tm.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skill Gap Analysis Box */}
              <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 12, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <AlertTriangle style={{ width: 16, height: 16, color: '#d97706' }} />
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#b45309' }}>Skill Gap Analysis</span>
                </div>
                {selectedProject.skillGaps.mustHave.length === 0 && selectedProject.skillGaps.niceToHave.length === 0 ? (
                  <p style={{ fontSize: 12, color: '#047857' }}>✓ All required skills are fully covered by assigned team members.</p>
                ) : (
                  <div style={{ fontSize: 12, color: '#334155', spaceY: 4 }}>
                    {selectedProject.skillGaps.mustHave.length > 0 && (
                      <div><strong style={{ color: '#e11d48' }}>Must-have Missing:</strong> {selectedProject.skillGaps.mustHave.join(', ')}</div>
                    )}
                    {selectedProject.skillGaps.niceToHave.length > 0 && (
                      <div><strong style={{ color: '#b45309' }}>Nice-to-have Gap:</strong> {selectedProject.skillGaps.niceToHave.join(', ')}</div>
                    )}
                  </div>
                )}
              </div>

              {/* Expandable Cypher Query Toggle */}
              <div>
                <button
                  onClick={() => setShowCypher(!showCypher)}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'transparent', border: 'none', color: '#64748b', fontSize: 12, cursor: 'pointer', padding: '6px 0' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Code2 style={{ width: 14, height: 14, color: '#059669' }} />
                    <span>Cypher powering skill gap analysis</span>
                  </div>
                  {showCypher ? <ChevronUp style={{ width: 14, height: 14 }} /> : <ChevronDown style={{ width: 14, height: 14 }} />}
                </button>

                {showCypher && (
                  <pre className="cypher-block">
                    {selectedProject.cypherQuery}
                  </pre>
                )}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 48, color: '#64748b', fontSize: 13 }}>
              Select a project to inspect required skills and gaps.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
