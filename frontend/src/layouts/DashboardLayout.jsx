import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const DashboardLayout = ({ children }) => {
  const sidebarItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Active Exams', path: '/exam', icon: '📝' },
    { label: 'My Results', path: '/result', icon: '🏆' },
    { label: 'Profile', path: '#', icon: '👤' },
  ];

  return (
    <div className="flex flex-col h-screen bg-slate-900 overflow-hidden">
      {/* Top Navbar */}
      <Navbar user={{ name: 'Member' }} />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Hidden on small screens for simplicity */}
        <aside className="hidden lg:block w-64 h-full">
          <Sidebar items={sidebarItems} />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-950/20">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
