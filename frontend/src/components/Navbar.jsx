import { Link } from 'react-router-dom';

const Navbar = ({ user, onMenuToggle }) => {
  return (
    <nav className="h-20 px-4 sm:px-8 flex items-center justify-between">
      {/* 1. Left Section - Branding & Mobile Menu */}
      <div className="flex items-center gap-4">
        {/* Hamburger Menu - Visible only on mobile/tablet */}
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-black text-white shadow-md shadow-indigo-200">
            EP
          </div>
          <Link to="/dashboard" className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Exam<span className="text-indigo-600">Portal</span>
          </Link>
        </div>
      </div>
      
      {/* 2. Middle Section - Hidden on Mobile */}
      <div className="hidden lg:flex items-center gap-8">
        <Link to="/dashboard" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
        <Link to="/exam" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Exams</Link>
      </div>

      {/* 3. Right Section - User Profile */}
      <div className="flex items-center gap-3 sm:gap-6">
        {user ? (
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Student</span>
              <span className="text-sm font-bold text-slate-700 leading-tight">{user.name}</span>
            </div>
            
            <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

            <button className="flex items-center gap-2 bg-slate-50 hover:bg-white hover:text-indigo-600 p-2 sm:px-4 sm:py-2 rounded-lg text-sm font-bold border border-slate-200 hover:border-indigo-200 transition-all active:scale-95 text-slate-600">
              <span className="hidden sm:block">Logout</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        ) : (
          <Link to="/" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 sm:px-6 sm:py-2.5 rounded-xl text-sm font-bold transition-all">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
