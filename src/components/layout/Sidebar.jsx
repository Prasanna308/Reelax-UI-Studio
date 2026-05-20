import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  History, 
  Settings, 
  HelpCircle,
  LogOut,
  X
} from 'lucide-react';
import logo from '../../assets/logo.svg';
import avatar from '../../assets/avatar.svg';

export default function Sidebar({
  activeTab,
  onTabChange,
  isOpen,
  onClose,
  onProfileClick,
  onLogout
}) {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'history', label: 'History', icon: History }
  ];

  const supportItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: HelpCircle }
  ];

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-opacity duration-300"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-400 font-sans transform transition-transform duration-300 ease-in-out
        lg:static lg:transform-none lg:flex lg:flex-shrink-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Header Section */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-800 bg-slate-950">
          <img src={logo} alt="Reelax Logo" className="h-8" />
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-800 hover:text-white lg:hidden transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-7 overflow-y-auto">
          {/* Dashboard Group */}
          <div>
            <span className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Workspace
            </span>
            <div className="mt-3 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onTabChange(item.id);
                      onClose();
                    }}
                    className={`
                      flex items-center w-full px-3 py-2.5 rounded-figma-md text-sm font-medium transition-all duration-200 group
                      ${isActive 
                        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/10' 
                        : 'hover:text-white hover:bg-slate-800'}
                    `}
                  >
                    <Icon className={`w-4 h-4 mr-3 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Settings & Support */}
          <div>
            <span className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              System
            </span>
            <div className="mt-3 space-y-1">
              {supportItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onTabChange(item.id);
                      onClose();
                    }}
                    className={`
                      flex items-center w-full px-3 py-2.5 rounded-figma-md text-sm font-medium transition-all duration-200 group
                      ${isActive 
                        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/10' 
                        : 'hover:text-white hover:bg-slate-800'}
                    `}
                  >
                    <Icon className={`w-4 h-4 mr-3 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Footer profile info */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <div onClick={onProfileClick} className="flex items-center space-x-3 overflow-hidden cursor-pointer">
            <img src={avatar} alt="User Avatar" className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700" />
            <div className="text-left overflow-hidden">
              <p className="text-sm font-medium text-white truncate font-sans">Prasanna Teella</p>
              <p className="text-xs text-slate-500 truncate font-sans">prasanna@nxtwave.in</p>
            </div>
          </div>
          <button onClick={onLogout} className="p-1.5 rounded-figma-sm text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>

      </aside>
    </>
  );
}
