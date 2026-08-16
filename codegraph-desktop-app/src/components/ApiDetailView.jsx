import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function ApiDetailView({ api, onBack }) {
  if (!api) return null;

  return (
    <div>
      {/* Back to Dashboard Navigation Button */}
      <button onClick={onBack} className="back-button">
        <ArrowLeft style={{ width: 16, height: 16 }} />
        <span>Back to Dashboard</span>
      </button>

      {/* Main API Info Header Card */}
      <div className="api-detail-header-card">
        <h1 className="api-detail-title">{api.name}</h1>
        <p className="api-detail-desc">{api.description}</p>
      </div>

      {/* 2-Column Dependency Columns Grid */}
      <div className="columns-grid">
        {/* Left Column: Frontend Usages */}
        <div className="column-card">
          <div className="column-header">
            <span className="column-icon">🖥️</span>
            <h2 className="column-title">Frontend (Where this API is used)</h2>
          </div>

          <div className="section-group">
            <div className="section-group-title">{api.frontend.title}</div>
            <div className="item-card-list">
              {api.frontend.items.map((item, idx) => (
                <div key={idx} className="detail-item-card">
                  <div className="detail-item-title">{item.name}</div>
                  {item.description && (
                    <div className="detail-item-desc">{item.description}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Backend Dependencies */}
        <div className="column-card">
          <div className="column-header">
            <span className="column-icon">⚙️</span>
            <h2 className="column-title">Backend (What this API relies on)</h2>
          </div>

          {/* Microservices Section */}
          {api.backend.services?.length > 0 && (
            <div className="section-group">
              <div className="section-group-title">Microservices used:</div>
              <div className="item-card-list">
                {api.backend.services.map((svc, idx) => (
                  <div key={idx} className="detail-item-card">
                    <div className="detail-item-title">{svc.name}</div>
                    {svc.description && (
                      <div className="detail-item-desc">{svc.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Databases Connected Section */}
          {api.backend.databases?.length > 0 && (
            <div className="section-group">
              <div className="section-group-title">Databases connected:</div>
              <div className="item-card-list">
                {api.backend.databases.map((db, idx) => (
                  <div key={idx} className="detail-item-card">
                    <div className="detail-item-title">{db.name}</div>
                    {db.description && (
                      <div className="detail-item-desc">{db.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Third-Party External Services Section */}
          {api.backend.external?.length > 0 && (
            <div className="section-group">
              <div className="section-group-title">Third-party External Services:</div>
              <div className="item-card-list">
                {api.backend.external.map((ext, idx) => (
                  <div key={idx} className="detail-item-card">
                    <div className="detail-item-title">{ext.name}</div>
                    {ext.description && (
                      <div className="detail-item-desc">{ext.description}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
