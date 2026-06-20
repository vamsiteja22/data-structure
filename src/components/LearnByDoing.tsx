import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight } from 'lucide-react';

interface LearnByDoingProps {
  quizzes: QuizQuestion[];
}

export const LearnByDoing: React.FC<LearnByDoingProps> = ({ quizzes }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);

  // Reset state when quizzes change (e.g. user changed DS tab)
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
  }, [quizzes]);

  if (!quizzes || quizzes.length === 0) return null;

  const currentQuiz = quizzes[currentIndex];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      // Loop back to start or stay
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const isCorrect = selectedOption === currentQuiz.correctAnswer;

  return (
    <div className="bg-[#131A2E] border border-[#1F2947] rounded-2xl p-6 shadow-xl select-none max-w-3xl mx-auto w-full mt-6">
      <div className="flex items-center justify-between border-b border-[#1F2947] pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#4F8CFF]/10 text-[#4F8CFF]">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-wide">Learn By Doing</h3>
            <p className="text-xs text-[#8B98B8]">Interactive instant feedback questions</p>
          </div>
        </div>
        <div className="text-xs font-semibold text-[#6C7D9F] bg-[#0B1020] px-3 py-1.5 rounded-xl border border-[#1F2947]">
          Question {currentIndex + 1} of {quizzes.length}
        </div>
      </div>

      {/* Question */}
      <h4 className="text-sm font-semibold text-slate-100 mb-4 leading-relaxed">
        {currentQuiz.question}
      </h4>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {currentQuiz.options.map((option, idx) => {
          let optionStyle = "bg-[#0B1020] border-[#1F2947] text-[#9AA8C7] hover:border-[#4F8CFF]/50 hover:text-white";
          
          if (isAnswered) {
            if (idx === currentQuiz.correctAnswer) {
              optionStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084] font-semibold";
            } else if (idx === selectedOption) {
              optionStyle = "bg-red-500/20 border-red-500 text-red-400 font-semibold";
            } else {
              optionStyle = "bg-[#0B1020] border-[#1F2947] text-[#6C7D9F] opacity-50";
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
              className={`p-4 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between cursor-pointer disabled:cursor-default ${optionStyle}`}
            >
              <span>{option}</span>
              {isAnswered && idx === currentQuiz.correctAnswer && (
                <CheckCircle2 className="w-4 h-4 text-[#00D084] shrink-0 ml-2" />
              )}
              {isAnswered && idx === selectedOption && idx !== currentQuiz.correctAnswer && (
                <XCircle className="w-4 h-4 text-red-500 shrink-0 ml-2" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback & Explanation */}
      {isAnswered && (
        <div className={`p-4 rounded-xl border flex items-start justify-between gap-4 animate-fadeIn ${
          isCorrect 
            ? 'bg-[#00D084]/10 border-[#00D084]/30 text-[#00D084]' 
            : 'bg-red-500/10 border-red-500/30 text-red-300'
        }`}>
          <div>
            <span className="font-bold text-xs uppercase tracking-wider block mb-1">
              {isCorrect ? '🎯 Correct!' : '💡 Explanation'}
            </span>
            <p className="text-xs text-slate-200 leading-relaxed font-normal">
              {currentQuiz.explanation}
            </p>
          </div>

          <button
            onClick={handleNext}
            className={`px-4 py-2 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 shadow-md transition-all shrink-0 cursor-pointer ${
              isCorrect ? 'bg-[#00D084] hover:bg-[#00B573]' : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            <span>{currentIndex < quizzes.length - 1 ? 'Next Question' : 'Restart Quiz'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
