import React from 'react';

export default function LayoutWrapper({
  sidebar: SidebarElement,
  header: HeaderElement,
  children
}) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans">
      
      {/* Sidebar Section */}
      {SidebarElement}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 h-full min-w-0 overflow-hidden">
        
        {/* Header Section */}
        {HeaderElement}

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto bg-slate-50 focus:outline-none p-6 relative">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>

      </div>

    </div>
  );
}
