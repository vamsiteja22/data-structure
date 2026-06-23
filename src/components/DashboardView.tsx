import React, { useState } from 'react';
import { dsContentData } from '../data/dsContent';
import { DSType, QuizQuestion, InterviewQuestion } from '../types';
import { 
  Trophy, 
  HelpCircle, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  Code,
  Flame
} from 'lucide-react';

interface DashboardViewProps {
  visualizedDS: string[];
  isDarkMode: boolean;
  setActiveDS: (ds: DSType) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  visualizedDS,
  isDarkMode,
  setActiveDS
}) => {
  // Navigation inside dashboard
  const [activeTab, setActiveTab] = useState<'progress' | 'quizzes' | 'interviews'>('progress');
  
  // Quiz states
  const [selectedTopic, setSelectedTopic] = useState<DSType>('arrays');
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Accordion state for interview questions
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  // Total items list for progress tracking
  const dsList: { id: DSType; name: string }[] = [
    { id: 'arrays', name: 'Arrays' },
    { id: 'linked-lists', name: 'Linked Lists' },
    { id: 'stack', name: 'Stack' },
    { id: 'queue', name: 'Queue' },
    { id: 'trees', name: 'Trees & Heaps' },
    { id: 'graphs', name: 'Graphs' },
    { id: 'hash-tables', name: 'Hash Tables' },
    { id: 'advanced', name: 'Advanced Structures' },
    { id: 'sorting', name: 'Sorting' },
    { id: 'searching', name: 'Searching' }
  ];

  const totalTopics = dsList.length;
  const completedCount = dsList.filter(item => visualizedDS.includes(item.id)).length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  // Start quiz
  const quizzes: QuizQuestion[] = dsContentData[selectedTopic]?.quizzes || [];
  const currentQuiz = quizzes[currentQuizIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === currentQuiz.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    if (currentQuizIdx < quizzes.length - 1) {
      setCurrentQuizIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuizIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className={`w-full max-w-4xl p-6 bg-white dark:bg-[#131A2E]/25 border border-slate-200 dark:border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-xl select-none`}>
      {/* Dashboard Sub Header Navigation */}
      <div className="flex border-b border-slate-200 dark:border-[#1F2947] pb-4 mb-6 justify-center md:justify-start gap-4">
        {(['progress', 'quizzes', 'interviews'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-[#4F8CFF] text-white'
                : 'hover:bg-slate-100 dark:hover:bg-[#1B2544] opacity-80'
            }`}
          >
            {tab === 'progress' ? 'Syllabus Progress' : tab === 'quizzes' ? 'Quiz Arena' : 'Interview prep'}
          </button>
        ))}
      </div>

      {/* TAB 1: SYLLABUS PROGRESS TRACKER */}
      {activeTab === 'progress' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-slate-50 dark:bg-[#0B1020]/40 border border-slate-200 dark:border-[#1F2947]">
            <div className="space-y-2">
              <h3 className="text-lg font-black flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                Your Learning Journey
              </h3>
              <p className="text-xs text-slate-400 max-w-md">
                We track the data structures you visualize or solve quizzes for. Finish all items to earn your master badge!
              </p>
            </div>
            
            {/* Progress Circular/Bar visual */}
            <div className="flex flex-col items-center gap-2">
              <div className="relative w-20 h-20 flex items-center justify-center rounded-full border-4 border-[#2A365C] bg-[#131A2E]/20">
                <span className="text-base font-extrabold text-[#00D084]">{progressPercent}%</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold">{completedCount}/{totalTopics} Completed</span>
            </div>
          </div>

          {/* Curriculum checklist grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dsList.map((item) => {
              const isDone = visualizedDS.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveDS(item.id)}
                  className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    isDone 
                      ? 'bg-[#00D084]/5 border-[#00D084]/20 hover:border-[#00D084]/40' 
                      : 'bg-white dark:bg-[#131A2E]/30 border-slate-200 dark:border-[#2A365C] hover:border-[#4F8CFF]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      isDone ? 'bg-[#00D084]/20 text-[#00D084]' : 'bg-slate-100 dark:bg-[#0B1020] text-slate-400'
                    }`}>
                      {isDone ? <Check className="w-3.5 h-3.5" /> : <span className="text-[10px]">•</span>}
                    </div>
                    <span className="text-xs font-bold">{item.name}</span>
                  </div>
                  <span className="text-[10px] text-[#4F8CFF] font-bold">Visualize →</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE QUIZ ARENA */}
      {activeTab === 'quizzes' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Topic selector */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {dsList.filter(item => item.id !== 'advanced' && item.id !== 'dashboard').map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedTopic(item.id);
                  handleResetQuiz();
                }}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all border cursor-pointer ${
                  selectedTopic === item.id
                    ? 'bg-[#00D084] text-[#0B1020] border-[#00D084]'
                    : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {quizzes.length === 0 ? (
            <div className="text-center italic text-slate-400 py-10 text-xs">No quiz questions loaded for this section yet.</div>
          ) : quizFinished ? (
            /* Finished Card */
            <div className="text-center p-8 bg-slate-50 dark:bg-[#0B1020]/40 border border-slate-200 dark:border-[#1F2947] rounded-2xl max-w-md mx-auto space-y-4">
              <Trophy className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
              <h3 className="text-base font-black">Quiz Finished!</h3>
              <p className="text-xs text-slate-400">
                You scored <span className="font-extrabold text-[#00D084]">{score}</span> out of <span className="font-bold">{quizzes.length}</span>.
              </p>
              <button
                onClick={handleResetQuiz}
                className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-5 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Retake Quiz
              </button>
            </div>
          ) : (
            /* Active Question Card */
            <div className="bg-slate-50 dark:bg-[#0B1020]/40 border border-slate-200 dark:border-[#1F2947] rounded-2xl p-5 space-y-4">
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                <span>Question {currentQuizIdx + 1} of {quizzes.length}</span>
                <span className="bg-[#4F8CFF]/10 text-[#4F8CFF] px-2 py-0.5 rounded">Score: {score}</span>
              </div>
              
              <h4 className="text-xs font-bold leading-relaxed">{currentQuiz.question}</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentQuiz.options.map((opt, idx) => {
                  let style = "bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] hover:border-[#4F8CFF]";
                  if (isAnswered) {
                    if (idx === currentQuiz.correctAnswer) style = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";
                    else if (idx === selectedOption) style = "bg-red-500/20 border-red-500 text-red-300";
                    else style = "opacity-40";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`p-3.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="p-3 bg-[#131A2E]/50 border border-[#2A365C] rounded-xl flex items-start justify-between gap-4">
                  <div className="text-[11px] leading-relaxed">
                    <span className="font-extrabold text-[#00D084] block mb-1">🎯 Explanation</span>
                    {currentQuiz.explanation}
                  </div>
                  <button
                    onClick={handleNextQuiz}
                    className="bg-[#00D084] text-[#0B1020] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    Next <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CURATED INTERVIEW PREPARATION */}
      {activeTab === 'interviews' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Select topic */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {dsList.filter(item => item.id !== 'dashboard').map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedTopic(item.id);
                  setExpandedQuestion(null);
                  setShowSolution(false);
                }}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all border cursor-pointer ${
                  selectedTopic === item.id
                    ? 'bg-[#4F8CFF] text-white border-[#4F8CFF]'
                    : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Curated list accordions */}
          <div className="space-y-3">
            {(() => {
              const qList: InterviewQuestion[] = dsContentData[selectedTopic]?.interviewQuestions || [];
              if (qList.length === 0) {
                return (
                  <div className="text-center italic text-slate-400 py-10 text-xs flex flex-col items-center gap-2">
                    <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
                    <span>Interview prep cards loaded. Take quizzes or view code implementations to prepare!</span>
                  </div>
                );
              }

              return qList.map((q) => {
                const isExpanded = expandedQuestion === q.id;
                
                let diffStyle = "bg-green-500/10 text-green-400";
                if (q.difficulty === 'Medium') diffStyle = "bg-amber-500/10 text-amber-400";
                else if (q.difficulty === 'Hard') diffStyle = "bg-rose-500/10 text-rose-400";

                return (
                  <div key={q.id} className="border border-slate-200 dark:border-[#1F2947] rounded-xl overflow-hidden">
                    <button
                      onClick={() => {
                        setExpandedQuestion(isExpanded ? null : q.id);
                        setShowSolution(false);
                      }}
                      className="w-full p-4 flex items-center justify-between bg-slate-50 dark:bg-[#0B1020]/20 hover:bg-slate-100 dark:hover:bg-[#1C2646]/25 cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${diffStyle}`}>{q.difficulty}</span>
                        <span className="text-xs font-bold">{q.title}</span>
                      </div>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>

                    {isExpanded && (
                      <div className="p-4 border-t border-slate-200 dark:border-[#1F2947] bg-white dark:bg-[#0B1020]/10 space-y-4">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Problem Prompt</span>
                          <p className="text-xs leading-relaxed">{q.description}</p>
                        </div>

                        <div className="space-y-1 p-3 bg-amber-500/5 border border-amber-500/20 rounded-lg">
                          <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-wider block">Algorithmic Hint</span>
                          <p className="text-[11px] leading-relaxed text-slate-300">{q.hint}</p>
                        </div>

                        <div className="space-y-2">
                          <button
                            onClick={() => setShowSolution(!showSolution)}
                            className="bg-[#131A2E] hover:bg-[#1D2849] border border-[#2A365C] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer flex items-center gap-1.5"
                          >
                            <Code className="w-3.5 h-3.5 text-[#4F8CFF]" />
                            {showSolution ? 'Hide Solution Code' : 'Reveal Solution Code'}
                          </button>

                          {showSolution && (
                            <pre className="p-3 bg-[#131A2E] text-indigo-300 rounded-lg border border-[#2A365C] text-[10px] font-mono overflow-x-auto leading-relaxed max-h-60">
                              <code>{q.solution}</code>
                            </pre>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
