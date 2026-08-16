import React, { useState } from 'react';
import { PEOPLE_DIRECTORY, TEAMS, SKILLS_LIST } from '../data/talentData';
import { Sparkles, Briefcase, Users } from 'lucide-react';

export default function PeopleTab({ selectedPerson, onSelectPerson }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState('all');

  const activePerson = selectedPerson || PEOPLE_DIRECTORY[0];

  const filteredPeople = PEOPLE_DIRECTORY.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTeam = selectedTeam === 'all' || p.team === selectedTeam;
    const matchesSkill = selectedSkill === 'all' || p.skills.some(s => s.name === selectedSkill);
    return matchesSearch && matchesTeam && matchesSkill;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="banner-card">
        <div className="banner-eyebrow">DIRECTORY</div>
        <h1 className="banner-title">People, skills, projects, and mentorship in one graph.</h1>
      </div>

      {/* Filters Row */}
      <div className="filters-grid">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search people..."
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
          value={selectedSkill}
          onChange={(e) => setSelectedSkill(e.target.value)}
          className="input-control"
        >
          <option value="all">Any skill</option>
          {SKILLS_LIST.slice(0, 10).map((s, idx) => (
            <option key={idx} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* 2-Column Split Workspace */}
      <div className="split-workspace">
        {/* Left Column: People Directory */}
        <div className="content-card">
          <div className="card-title" style={{ marginBottom: 16 }}>People</div>
          <div>
            {filteredPeople.map(p => {
              const isSelected = activePerson.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectPerson(p)}
                  className={`list-item-card ${isSelected ? 'selected' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="item-initials-badge">{p.initials}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: '#475569' }}>{p.role}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{p.team}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Person Profile Inspector */}
        <div className="content-card">
          {activePerson ? (
            <div className="space-y-5">
              {/* Profile Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 16, borderBottom: '1px solid #e2e8f0' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, #4f46e5, #0284c7)', color: '#ffffff', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {activePerson.initials}
                </div>
                <div>
                  <h2 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>{activePerson.name}</h2>
                  <div style={{ fontSize: 12, color: '#4f46e5', fontWeight: 600 }}>{activePerson.role}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{activePerson.team}</div>
                </div>
              </div>

              {/* Bio */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 6 }}>Summary</div>
                <p style={{ fontSize: 12, color: '#334155', lineHeight: 1.5, background: '#f8fafc', padding: 12, borderRadius: 10, border: '1px solid #e2e8f0' }}>
                  {activePerson.bio}
                </p>
              </div>

              {/* Skills Matrix */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles style={{ width: 14, height: 14, color: '#0284c7' }} />
                  <span>Skills & Competency Ratings</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {activePerson.skills.map((s, idx) => (
                    <span key={idx} className="skill-tag">
                      {s.name} <span style={{ color: '#d97706', marginLeft: 4 }}>L{s.level}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Briefcase style={{ width: 14, height: 14, color: '#d97706' }} />
                  <span>Assigned Projects</span>
                </div>
                <div className="space-y-2">
                  {activePerson.projects.map((proj, idx) => (
                    <div key={idx} style={{ background: '#f8fafc', padding: 10, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #e2e8f0' }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{proj.title}</span>
                      <span style={{ fontSize: 11, color: '#4338ca', background: '#e0e7ff', padding: '2px 8px', borderRadius: 4 }}>{proj.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collaborators */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Users style={{ width: 14, height: 14, color: '#059669' }} />
                  <span>Key Collaborators</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {activePerson.collaborators.map((collab, idx) => (
                    <span key={idx} style={{ fontSize: 11, background: '#f1f5f9', color: '#334155', padding: '4px 10px', borderRadius: 6, border: '1px solid #e2e8f0' }}>
                      {collab}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 48, color: '#64748b', fontSize: 13 }}>
              Select a person to open their skill graph profile.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
