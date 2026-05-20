import React from 'react';
import { Menu, Bell, Search, Globe, ChevronDown } from 'lucide-react';
import avatar from '../../assets/avatar.svg';

export default function Header({
  activeTab,
  onMenuToggle,
  onProfileClick
}) {
  const getTitle = () => {
    switch (activeTab) {
      case 'overview':
        return 'System Overview';
      case 'analytics':
        return 'Advanced Performance Analytics';
      case 'history':
        return 'Operation History Log';
      case 'settings':
        return 'System Settings';
      case 'help':
        return 'Help & Support';
      default:
        return 'Reelax Dashboard';
    }
  };

  const getSubTitle = () => {
    switch (activeTab) {
      case 'overview':
        return 'Track your workspace key metrics and activities.';
      case 'analytics':
        return 'In-depth performance charts and metric segments.';
      case 'history':
        return 'Detailed transaction log and action audit.';
      default:
        return 'Welcome back to your workspace.';
    }
  };

  return (
    <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 font-sans relative z-30">
      
      {/* Title & Mobile Trigger */}
      <div className="flex items-center space-x-3">
        <button 
          onClick={onMenuToggle}
          className="p-1.5 -ml-1 rounded-figma-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 lg:hidden transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="text-left hidden sm:block">
          <h1 className="text-lg font-bold text-slate-900 font-heading tracking-tight leading-tight m-0">
            {getTitle()}
          </h1>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            {getSubTitle()}
          </p>
        </div>
        <h1 className="text-sm font-bold text-slate-900 font-heading block sm:hidden m-0">
          {getTitle()}
        </h1>
      </div>

      {/* Header Actions */}
      <div className="flex items-center space-x-4">
        {/* Environment badge */}
        <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-100">
          <Globe className="w-3 h-3 mr-1" />
          Production Environment
        </span>

        {/* Notifications button */}
        <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full relative transition-all duration-200">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
        </button>

        {/* Vertical divider */}
        <div className="h-6 w-px bg-slate-200"></div>

        {/* Profile indicator */}
        <button onClick={onProfileClick} className="flex items-center space-x-2 text-left p-1 rounded-figma-md hover:bg-slate-50 transition-colors">
          <img src={avatar} alt="User Profile" className="w-8 h-8 rounded-full border border-slate-200 bg-slate-100" />
          <span className="text-xs font-semibold text-slate-700 hidden lg:inline-block">Teella P.</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden lg:inline-block" />
        </button>
      </div>

    </header>
  );
}
