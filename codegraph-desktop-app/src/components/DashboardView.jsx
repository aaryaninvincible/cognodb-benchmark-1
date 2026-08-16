import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { API_DATABASE } from '../data/apiData';

export default function DashboardView({ onSelectApi }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredApis = API_DATABASE.filter(api => 
    api.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    api.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* API Dependency Search Card */}
      <div className="search-card">
        <h2 className="card-header-title">API Dependency Search</h2>
        <p className="card-header-subtitle">
          Select any endpoint below to inspect its frontend usage and backend connections.
        </p>

        {/* Search Input Container */}
        <div ref={searchRef} className="search-wrapper">
          <div 
            onClick={() => setIsDropdownOpen(true)}
            className="search-input-box"
          >
            <Search className="search-icon" />
            <input
              type="text"
              value={searchTerm}
              onFocus={() => setIsDropdownOpen(true)}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsDropdownOpen(true);
              }}
              placeholder="Click here to show all APIs, or type to search..."
              className="search-input"
            />
          </div>

          {/* Search Dropdown List (Vertical Full-Width Stack) */}
          {isDropdownOpen && (
            <div className="dropdown-popup">
              {filteredApis.length === 0 ? (
                <div style={{ padding: 16, fontSize: 13, color: '#94a3b8', textAlign: 'center' }}>
                  No APIs matching "{searchTerm}"
                </div>
              ) : (
                filteredApis.map((api) => (
                  <button
                    key={api.id}
                    onClick={() => {
                      onSelectApi(api);
                      setIsDropdownOpen(false);
                    }}
                    className="dropdown-item"
                  >
                    <div>
                      <div className="dropdown-item-title">{api.name}</div>
                      <div className="dropdown-item-desc">{api.description}</div>
                    </div>
                    <ChevronRight style={{ width: 16, height: 16, color: '#94a3b8', flexShrink: 0 }} />
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Recent APIs Container */}
      <div className="wexa-card">
        <div className="recent-title-row">
          <ChevronRight className="chevron-icon" style={{ strokeWidth: 3 }} />
          <h3 className="card-header-title">Recent APIs</h3>
        </div>

        {/* Stacked Vertical Full-Width API Item Cards */}
        <div className="recent-apis-list">
          {API_DATABASE.map((api) => (
            <button
              key={api.id}
              onClick={() => onSelectApi(api)}
              className="api-item-card"
            >
              <div>
                <div className="api-item-title">{api.name}</div>
                <div className="api-item-desc">{api.description}</div>
              </div>
              <ChevronRight className="chevron-icon" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
