/**
 * QuestionCard Component
 * Renders a single question and its options with interactive selection.
 */
const QuestionCard = ({ question, selectedOption, onSelect }) => {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      
      {/* 1. Question Text */}
      <div className="space-y-4">
        <span className="text-xs font-black text-indigo-500 uppercase tracking-[0.2em]">Question</span>
        <h2 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">
          {question.text}
        </h2>
      </div>

      {/* 2. Options List */}
      <div className="grid gap-3">
        {question.options.map((option) => {
          const isSelected = selectedOption === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => onSelect(option.id)}
              className={`
                w-full flex items-center gap-4 px-6 py-5 rounded-2xl border-2 transition-all text-left group
                ${isSelected 
                  ? 'border-indigo-600 bg-indigo-50/50 ring-4 ring-indigo-500/5' 
                  : 'border-slate-100 hover:border-slate-200 bg-white hover:bg-slate-50'
                }
              `}
            >
              {/* Custom Radio Circle */}
              <div className={`
                w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                ${isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 group-hover:border-slate-400'}
              `}>
                {isSelected && <div className="w-2 h-2 bg-white rounded-full"></div>}
              </div>

              <span className={`text-lg font-bold ${isSelected ? 'text-indigo-900' : 'text-slate-600'}`}>
                {option.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
