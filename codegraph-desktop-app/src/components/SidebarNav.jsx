import React, { useState } from 'react';
import { LayoutDashboard, Users, Briefcase, GitMerge, Network, Database, Menu, X } from 'lucide-react';

export default function SidebarNav({ activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'people', label: 'People', icon: Users },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'connect', label: 'Connect', icon: GitMerge },
    { id: 'explore', label: 'Explore', icon: Network }
  ];

  return (
    <aside className="sidebar">
      {/* Mobile Top Header */}
      <div className="mobile-nav-bar">
        <div className="brand-header">
          <div className="brand-logo-badge">TG</div>
          <div>
            <div className="brand-info-title">TalentGraph</div>
            <div className="brand-info-subtitle">CognoDB org intelligence</div>
          </div>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="hamburger-btn"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X style={{ width: 20, height: 20 }} /> : <Menu style={{ width: 20, height: 20 }} />}
        </button>
      </div>

      {/* Desktop Brand Header */}
      <div className={`desktop-nav-group ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="brand-header hidden md:flex" style={{ marginBottom: 20 }}>
          <div className="brand-logo-badge">TG</div>
          <div>
            <div className="brand-info-title">TalentGraph</div>
            <div className="brand-info-subtitle">CognoDB org intelligence</div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="nav-menu" style={{ width: '100%' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className="nav-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Connection Status Badge Footer */}
      <div className={`status-badge-footer ${mobileMenuOpen ? 'flex' : 'hidden md:flex'}`}>
        <span className="status-dot"></span>
        <Database style={{ width: 14, height: 14 }} />
        <span>Connected to CognoDB</span>
      </div>
    </aside>
  );
}
