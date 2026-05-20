import React, { useState } from 'react';
import LayoutWrapper from './components/layout/LayoutWrapper';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import TabSwitcher from './components/dashboard/TabSwitcher';
import OverviewTab from './components/dashboard/OverviewTab';
import AnalyticsTab from './components/dashboard/AnalyticsTab';
import DataTable from './components/dashboard/DataTable';
import SettingsTab from './components/dashboard/SettingsTab';
import HelpTab from './components/dashboard/HelpTab';
import ProfileModal from './components/common/ProfileModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const profileData = (() => {
    try {
      const saved = localStorage.getItem('reelax_profile');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  })();

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleProfileOpen = () => setIsProfileOpen(true);
  const handleProfileClose = () => setIsProfileOpen(false);

  const handleLogout = () => {
    try {
      localStorage.removeItem('reelax_profile');
      localStorage.removeItem('reelax_preferences');
      localStorage.removeItem('reelax_notifications');
    } catch (e) {
      // ignore
    }
    setActiveTab('overview');
    // reload to reset app state
    window.location.reload();
  };

  // Render view corresponding to current tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab onTabChange={handleTabChange} />;
      case 'analytics':
        return <AnalyticsTab />;
      case 'history':
        return <DataTable />;
      case 'settings':
        return <SettingsTab />;
      case 'help':
        return <HelpTab />;
      default:
        return <OverviewTab onTabChange={handleTabChange} />;
    }
  };

  return (
    <LayoutWrapper
      sidebar={
        <Sidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          onProfileClick={handleProfileOpen}
          onLogout={handleLogout}
        />
      }
      header={
        <Header
          activeTab={activeTab}
          onMenuToggle={toggleSidebar}
          onProfileClick={handleProfileOpen}
        />
      }
    >
      {/* Tab Controls Bar */}
      <div className="w-full flex justify-start items-center">
        <TabSwitcher
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      </div>

      {/* Main Tab Content Panel */}
      <div className="w-full transition-all duration-350 ease-in-out">
        {renderTabContent()}
      </div>

      <ProfileModal isOpen={isProfileOpen} onClose={handleProfileClose} profile={profileData} />

    </LayoutWrapper>
  );
}
