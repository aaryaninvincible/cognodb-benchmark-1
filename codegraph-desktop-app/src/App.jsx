import React, { useState } from 'react';
import SidebarNav from './components/SidebarNav';
import DashboardTab from './components/DashboardTab';
import PeopleTab from './components/PeopleTab';
import ProjectsTab from './components/ProjectsTab';
import ConnectTab from './components/ConnectTab';
import ExploreTab from './components/ExploreTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedPerson, setSelectedPerson] = useState(null);

  const handleSelectPersonFromDashboard = (person) => {
    setSelectedPerson(person);
    setActiveTab('people');
  };

  return (
    <div className="app-shell">
      {/* Left Sidebar Navigation */}
      <SidebarNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Workspace */}
      <main className="main-workspace">
        {activeTab === 'dashboard' && (
          <DashboardTab
            onSelectPerson={handleSelectPersonFromDashboard}
          />
        )}

        {activeTab === 'people' && (
          <PeopleTab
            selectedPerson={selectedPerson}
            onSelectPerson={setSelectedPerson}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsTab />
        )}

        {activeTab === 'connect' && (
          <ConnectTab />
        )}

        {activeTab === 'explore' && (
          <ExploreTab />
        )}
      </main>
    </div>
  );
}
