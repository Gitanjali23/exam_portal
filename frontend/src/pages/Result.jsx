export default function Result() {
  const resultData = {
    score: 85,
    total: 100,
    rightAnswers: 17,
    wrongAnswers: 3,
    timeTaken: "42 mins",
    summary: "Excellent work! You have a strong grasp of the core concepts, especially in component lifecycles and state management."
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-in fade-in duration-700">
      {/* 1. Main Result Card */}
      <div className="bg-white p-10 rounded-2xl shadow-xl shadow-slate-200 border border-slate-100 w-full max-w-xl text-center space-y-8">
        
        {/* 2. Success Header */}
        <div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 rounded-full mb-4">
            <span className="text-3xl">🎉</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Exam Completed!</h1>
          <p className="text-slate-500 font-medium">Here is how you performed today.</p>
        </div>

        {/* 3. Prominent Score Section */}
        <div className="py-6 border-y border-slate-50 flex flex-col items-center">
          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Final Score</span>
          <div className="relative">
             <div className="text-7xl font-black text-indigo-600 tracking-tighter">
              {resultData.score}<span className="text-3xl text-slate-300 ml-1">/{resultData.total}</span>
            </div>
          </div>
          <div className="mt-4 px-4 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-black uppercase rounded-full">
            Great Achievement
          </div>
        </div>

        {/* 4. Performance Summary Grid */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Correct</p>
            <p className="text-lg font-bold text-emerald-600">{resultData.rightAnswers}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Incorrect</p>
            <p className="text-lg font-bold text-rose-500">{resultData.wrongAnswers}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Time</p>
            <p className="text-lg font-bold text-slate-700">{resultData.timeTaken}</p>
          </div>
        </div>

        {/* 5. Qualitative Summary */}
        <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100/50">
          <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Performance Summary</h4>
          <p className="text-slate-600 text-sm leading-relaxed italic">
            "{resultData.summary}"
          </p>
        </div>

        {/* 6. Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row gap-4">
          <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98]">
            Review Answers
          </button>
          <button className="flex-1 bg-white hover:bg-slate-50 text-slate-600 font-bold py-4 rounded-xl border border-slate-200 transition-all active:scale-[0.98]">
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
