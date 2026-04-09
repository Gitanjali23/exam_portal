import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ items, onClose }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full p-6">
      <div className="mb-8 px-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Navigation</h3>
      </div>
      
      <nav className="flex flex-col gap-1.5 flex-1">
        {items.map((item, idx) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={idx}
              to={item.path}
              onClick={onClose}
              className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold transition-all group ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
              }`}
            >
              <span className={`text-xl transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400'}`}>
                {item.icon}
              </span>
              <span className="text-sm tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / Context Card inside sidebar */}
      <div className="p-4 bg-slate-50 rounded-3xl border border-slate-100 mt-auto">
        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Help Center</p>
        <p className="text-xs font-bold text-slate-700 leading-snug">Technical Support</p>
        <button className="text-[10px] text-indigo-600 mt-2 font-bold hover:underline">Contact Desk</button>
      </div>
    </div>
  );
};

export default Sidebar;
