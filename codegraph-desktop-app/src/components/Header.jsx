import React from 'react';
import { Activity, Database } from 'lucide-react';

export default function Header() {
  return (
    <header className="header-wrapper">
      {/* Top Left Brand Header */}
      <div className="brand-section">
        <div className="brand-row">
          <Activity className="brand-icon stroke-[2.5]" />
          <h1 className="brand-title">CodeGraph</h1>
        </div>
        <p className="brand-subtitle">
          Understand What Breaks Before You Deploy
        </p>
      </div>

      {/* Top Right Status Badge */}
      <div className="cognodb-badge">
        <span className="cognodb-badge-dot"></span>
        <Database style={{ width: 16, height: 16, color: '#10b981' }} />
        <span>CognoDB Connected</span>
      </div>
    </header>
  );
}
