import React, { useState } from 'react';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import ApiDetailView from './components/ApiDetailView';

export default function App() {
  const [selectedApi, setSelectedApi] = useState(null);

  return (
    <div className="app-container">
      {/* Top Header */}
      <Header />

      {/* Main Content Body */}
      <main>
        {selectedApi ? (
          <ApiDetailView
            api={selectedApi}
            onBack={() => setSelectedApi(null)}
          />
        ) : (
          <DashboardView
            onSelectApi={(api) => setSelectedApi(api)}
          />
        )}
      </main>
    </div>
  );
}
