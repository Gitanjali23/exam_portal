import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const MainLayout = ({ children }) => {
  const sidebarItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Exam', path: '/exam', icon: '📝' },
    { label: 'Results', path: '/result', icon: '🏆' },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-900 text-slate-200">
      {/* 1. Top Navbar - Fixed Height */}
      <header className="flex-none">
        <Navbar user={{ name: 'Member' }} />
      </header>

      {/* 2. Content Wrapper - Takes remaining height */}
      <div className="flex flex-1 overflow-hidden">
        {/* 3. Left Sidebar - Scrollable if needed, fixed width */}
        <aside className="flex-none hidden md:block w-72 overflow-y-auto border-r border-slate-800">
          <Sidebar items={sidebarItems} />
        </aside>

        {/* 4. Main Content Area - Primary Scroll Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto p-8 md:p-12 w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
