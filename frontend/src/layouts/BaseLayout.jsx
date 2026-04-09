import { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const BaseLayout = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '🏠' },
    { label: 'Exam Room', path: '/exam', icon: '📝' },
    { label: 'Statistics', path: '/result', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-700">
      {/* 1. Header Area - Responsive Navbar with Menu Toggle */}
      <header className="fixed top-0 left-0 right-0 z-[60] bg-white border-b border-slate-200">
        <Navbar 
          user={{ name: 'Member' }} 
          onMenuToggle={() => setSidebarOpen(!isSidebarOpen)}
        />
      </header>

      {/* 2. Main Body Area */}
      <div className="flex flex-1 pt-20">
        {/* 3. Sidebar - Desktop (Fixed) & Mobile (Overlay) */}
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        <aside className={`
          fixed lg:sticky top-20 bottom-0 left-0 z-50 w-72 bg-white border-r border-slate-200 overflow-y-auto transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <Sidebar items={menuItems} onClose={() => setSidebarOpen(false)} />
        </aside>

        {/* 4. Main Content Area */}
        <main className="flex-1 w-full min-w-0">
          <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default BaseLayout;
