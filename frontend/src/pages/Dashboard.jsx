import ExamCard from '../components/ExamCard';

/**
 * Dashboard Component
 * Clean, high-performance student overview with consistent spacing and typography.
 */
export default function Dashboard() {
  const dummyExams = [
    {
      id: 1,
      title: "Data Structures & Algorithms",
      description: "Comprehensive assessment of tree traversals, sorting algorithms, and complexity analysis.",
      duration: "60 mins",
      questions: 30
    },
    {
      id: 2,
      title: "React Hooks & Logic",
      description: "Test your knowledge on Hooks, Virtual DOM, and state management architectural patterns.",
      duration: "45 mins",
      questions: 20
    },
    {
      id: 3,
      title: "SQL Indexing & Design",
      description: "Deep dive into query optimization, primary keys, and relational normalization forms.",
      duration: "30 mins",
      questions: 15
    }
  ];

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* 1. Personalized Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-100 pb-12">
        <div className="space-y-2">
          <div className="inline-flex px-3 py-1 bg-indigo-50 border border-indigo-100/50 rounded-full mb-2">
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Active Session</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-tight">
            Hi, <span className="text-indigo-600">Member</span>
          </h1>
          <p className="text-slate-500 font-medium text-xl tracking-tight max-w-lg">
            Ready to challenge yourself? You have {dummyExams.length} assessments waiting for you.
          </p>
        </div>
        
        <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-xl shadow-inner">🏆</div>
          <div className="pr-4">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Current Rank</p>
             <p className="text-xl font-black text-slate-800 tracking-tight">#14</p>
          </div>
        </div>
      </header>

      {/* 2. Available Exams Grid */}
      <section className="space-y-10">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Available Exams</h2>
          <div className="flex-1 h-px bg-slate-100 mx-8 hidden md:block"></div>
          <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors bg-indigo-50 px-5 py-2 rounded-xl">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {dummyExams.map((exam) => (
            <ExamCard 
              key={exam.id}
              title={exam.title}
              description={exam.description}
              duration={exam.duration}
              questions={exam.questions}
            />
          ))}
        </div>
      </section>

      {/* 3. Empty State / Future Activity */}
      <div className="bg-white border border-slate-100 rounded-[3rem] p-16 text-center shadow-sm relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/20 via-transparent to-rose-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <p className="text-slate-400 font-bold text-lg tracking-tight italic relative z-10 max-w-2xl mx-auto">
          "The secret to getting ahead is getting started. More specialized tracks are currently being prepared for your curriculum."
        </p>
      </div>

    </div>
  );
}
