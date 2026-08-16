import React, { useState } from 'react';
import { PEOPLE_DIRECTORY, TEAMS, SKILLS_LIST } from '../data/talentData';
import { Search, User, Sparkles, Briefcase, Users, ChevronRight } from 'lucide-react';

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
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 16 }}>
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
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#ffffff' }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: '#94a3b8' }}>{p.role}</div>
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 16, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg, #4f46e5, #38bdf8)', color: '#ffffff', fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                  {activePerson.initials}
                </div>
                <div>
                  <h2 style={{ fontSize: 18, fontWeight: 800, color: '#ffffff' }}>{activePerson.name}</h2>
                  <div style={{ fontSize: 12, color: '#38bdf8', fontWeight: 600 }}>{activePerson.role}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{activePerson.team}</div>
                </div>
              </div>

              {/* Bio */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', uppercase: 'uppercase', marginBottom: 6 }}>Summary</div>
                <p style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.5, background: '#1a243b', padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.05)' }}>
                  {activePerson.bio}
                </p>
              </div>

              {/* Skills Matrix */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', uppercase: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles style={{ width: 14, height: 14, color: '#38bdf8' }} />
                  <span>Skills & Competency Ratings</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {activePerson.skills.map((s, idx) => (
                    <span key={idx} className="skill-tag">
                      {s.name} <span style={{ color: '#fbbf24', marginLeft: 4 }}>L{s.level}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', uppercase: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Briefcase style={{ width: 14, height: 14, color: '#fbbf24' }} />
                  <span>Assigned Projects</span>
                </div>
                <div className="space-y-2">
                  {activePerson.projects.map((proj, idx) => (
                    <div key={idx} style={{ background: '#1a243b', padding: 10, borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#ffffff' }}>{proj.title}</span>
                      <span style={{ fontSize: 11, color: '#a5b4fc', background: 'rgba(99, 102, 241, 0.15)', padding: '2px 8px', borderRadius: 4 }}>{proj.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collaborators */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', uppercase: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Users style={{ width: 14, height: 14, color: '#10b981' }} />
                  <span>Key Collaborators</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {activePerson.collaborators.map((collab, idx) => (
                    <span key={idx} style={{ fontSize: 11, background: '#1a243b', color: '#cbd5e1', padding: '4px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.05)' }}>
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
