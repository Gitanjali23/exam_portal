import { useState, useEffect } from 'react';
import QuestionCard from '../components/QuestionCard';

/**
 * Custom Hook: useExamSession
 * Logic-only layer for managing the exam lifecycle.
 */
function useExamSession(questions, initialTime) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSelect = (optionId) => {
    if (timeLeft <= 0) return;
    const currentQuestionId = questions[currentIndex].id;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestionId]: optionId }));
  };

  const goToNext = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex(prev => prev + 1);
  };

  const goToPrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  return {
    currentIndex,
    selectedAnswers,
    timeLeft,
    currentQuestion: questions[currentIndex],
    isFirst: currentIndex === 0,
    isLast: currentIndex === questions.length - 1,
    progress: (currentIndex + 1) / questions.length,
    handleSelect,
    goToNext,
    goToPrev
  };
}

/**
 * Exam Component
 * Polished UI for high-performance exam delivery.
 */
export default function Exam() {
  const questions = [
    {
      id: 1,
      text: "Which React hook is used to manage side effects like API calls and subscriptions?",
      options: [
        { id: 'a', text: "useState" },
        { id: 'b', text: "useEffect" },
        { id: 'c', text: "useContext" },
        { id: 'd', text: "useMemo" }
      ]
    },
    {
      id: 2,
      text: "What is the primary purpose of the Virtual DOM in React?",
      options: [
        { id: 'a', text: "To replace the browser DOM" },
        { id: 'b', text: "To perform heavy mathematical calculations" },
        { id: 'c', text: "To minimize expensive direct DOM manipulations" },
        { id: 'd', text: "To store global CSS styles" }
      ]
    },
    {
      id: 3,
      text: "In CSS Flexbox, which property is used to align items along the primary axis?",
      options: [
        { id: 'a', text: "align-items" },
        { id: 'b', text: "justify-content" },
        { id: 'c', text: "flex-direction" },
        { id: 'd', text: "display" }
      ]
    }
  ];

  const {
    currentIndex,
    selectedAnswers,
    timeLeft,
    currentQuestion,
    isFirst,
    isLast,
    progress,
    handleSelect,
    goToNext,
    goToPrev
  } = useExamSession(questions, 600);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isTimeLow = timeLeft <= 60;

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-1000 pb-20">
      
      {/* 1. Enhanced Progress & Timer Header */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-white px-10 py-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 gap-8">
        <div className="flex flex-col sm:flex-row items-center gap-8 flex-1 w-full sm:w-auto">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Assessment Progress</p>
            <p className="text-2xl font-black text-slate-900 tracking-tighter">
              Question <span className="text-indigo-600">{currentIndex + 1}</span> <span className="text-slate-200 mx-1">/</span> {questions.length}
            </p>
          </div>
          
          {/* Detailed Progress Bar */}
          <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden w-full max-w-[200px] relative shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-700 ease-out shadow-lg shadow-indigo-200"
              style={{ width: `${progress * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Dynamic Countdown Timer */}
        <div className={`
          flex items-center gap-4 px-8 py-3 rounded-2xl border-2 transition-all duration-700
          ${isTimeLow 
            ? 'border-rose-100 bg-rose-50 text-rose-600 shadow-lg shadow-rose-100 animate-pulse' 
            : 'border-slate-50 bg-slate-50 text-slate-700 shadow-inner'
          }
        `}>
          <div className="flex flex-col items-end leading-none">
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Time Left</span>
             <span className="text-2xl font-black font-mono tracking-tighter leading-none mt-1">
              {formatTime(timeLeft)}
             </span>
          </div>
          <div className={`w-3 h-3 rounded-full ${isTimeLow ? 'bg-rose-500' : 'bg-slate-300'} animate-pulse`}></div>
        </div>
      </div>

      {/* 2. Primary Question Delivery */}
      <QuestionCard 
        question={currentQuestion}
        selectedOption={selectedAnswers[currentQuestion.id]}
        onSelect={handleSelect}
      />

      {/* 3. Navigation Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-6">
        <button
          onClick={goToPrev}
          disabled={isFirst}
          className={`
            w-full sm:w-auto px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all active:scale-95
            ${isFirst 
              ? 'bg-white text-slate-300 border border-slate-100 cursor-not-allowed' 
              : 'bg-white text-slate-600 border-2 border-slate-100 hover:border-slate-300 hover:text-slate-900'
            }
          `}
        >
          Previous
        </button>

        {!isLast ? (
          <button
            onClick={goToNext}
            className="w-full sm:w-auto px-12 py-5 bg-slate-900 hover:bg-indigo-600 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-slate-200 transition-all active:scale-95 hover:-translate-y-1"
          >
            Next Question
          </button>
        ) : (
          <button className="w-full sm:w-auto px-12 py-5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-100 transition-all active:scale-95 hover:-translate-y-1">
            Finish & Submit
          </button>
        )}
      </div>

      {/* 5. Trust & Environment Footer */}
      <div className="flex items-center justify-center gap-4 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] pt-12">
        <div className="w-8 h-px bg-slate-100"></div>
        <span>Secure Proctoring Active</span>
        <div className="w-8 h-px bg-slate-100"></div>
      </div>
    </div>
  );
}
