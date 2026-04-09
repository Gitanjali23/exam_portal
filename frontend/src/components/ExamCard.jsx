/**
 * ExamCard Component
 * High-fidelity card representing an available assessment.
 */
const ExamCard = ({ title, description, duration, questions }) => {
  return (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-indigo-200/40 hover:border-indigo-100 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between">
      
      {/* Decorative accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -mr-10 -mt-10"></div>

      <div className="relative z-10">
        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
          {title.charAt(0)}
        </div>
        
        <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none mb-3 group-hover:text-indigo-600 transition-colors">
          {title}
        </h3>
        
        <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2 mb-8">
          {description}
        </p>
      </div>

      <div className="relative z-10 space-y-5">
        <div className="flex items-center gap-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">
          <div className="flex items-center gap-2">
            <span className="text-indigo-400">⏱</span>
            <span className="group-hover:text-slate-600 transition-colors">{duration}</span>
          </div>
          <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
          <div className="flex items-center gap-2">
            <span className="text-indigo-400">📚</span>
            <span className="group-hover:text-slate-600 transition-colors">{questions} Qs</span>
          </div>
        </div>

        <button className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-slate-100 group-hover:shadow-indigo-100">
          Start Now
        </button>
      </div>
    </div>
  );
};

export default ExamCard;
