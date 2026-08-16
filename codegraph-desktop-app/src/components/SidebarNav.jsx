import React from 'react';
import { LayoutDashboard, Users, Briefcase, GitMerge, Network, Database } from 'lucide-react';

export default function SidebarNav({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'people', label: 'People', icon: Users },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'connect', label: 'Connect', icon: GitMerge },
    { id: 'explore', label: 'Explore', icon: Network }
  ];

  return (
    <aside className="sidebar">
      <div>
        {/* Brand Header */}
        <div className="brand-header">
          <div className="brand-logo-badge">TG</div>
          <div>
            <div className="brand-info-title">TalentGraph</div>
            <div className="brand-info-subtitle">CognoDB org intelligence</div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon className="nav-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Status Footer */}
      <div className="status-badge-footer">
        <span className="status-dot"></span>
        <Database style={{ width: 14, height: 14 }} />
        <span>Connected to CognoDB</span>
      </div>
    </aside>
  );
}
