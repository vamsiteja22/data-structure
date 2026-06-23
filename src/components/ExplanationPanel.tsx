import React, { useState } from 'react';
import { DSType, OperationState } from '../types';
import { dsContentData } from '../data/dsContent';
import { codeSnippetsData } from '../data/codeSnippets';
import { 
  Terminal, 
  Clock, 
  Database, 
  BookOpen, 
  Sparkles,
  Info,
  Layers2,
  Code
} from 'lucide-react';

interface ExplanationPanelProps {
  activeDS: DSType;
  currentOp: OperationState | null;
  currentStepIndex: number;
  beginnerMode: boolean;
  isDarkMode: boolean;
}

type LangType = 'python' | 'java' | 'cpp' | 'javascript';

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  activeDS,
  currentOp,
  currentStepIndex,
  beginnerMode,
  isDarkMode
}) => {
  const [activeLang, setActiveLang] = useState<LangType>('javascript');
  
  if (activeDS === 'dashboard') {
    return (
      <aside className={`w-80 border-l h-screen flex flex-col items-center justify-center p-6 text-center select-none z-20 shrink-0 ${
        isDarkMode ? 'bg-[#131A2E] border-[#1F2947] text-white' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        <Info className="w-8 h-8 text-[#4F8CFF] mb-3" />
        <h3 className="text-sm font-bold">Dashboard Hub</h3>
        <p className="text-xs opacity-70 mt-1.5 leading-relaxed">
          Please review your statistics, test knowledge via Quizzes, or check interview questions in the center dashboard panel!
        </p>
      </aside>
    );
  }

  const dsInfo = dsContentData[activeDS];
  const currentStep = currentOp?.steps[currentStepIndex];

  // Helper to determine active snippet operation key
  const getSnippetOpKey = (): string => {
    if (!currentOp) {
      if (activeDS === 'sorting') return 'sort';
      if (activeDS === 'searching') return 'search';
      if (activeDS === 'graphs') return 'bfs';
      if (activeDS === 'stack') return 'push';
      if (activeDS === 'queue') return 'enqueue';
      return 'insert';
    }

    const opName = currentOp.operationName.toLowerCase();
    if (opName.includes('insert')) return 'insert';
    if (opName.includes('delete') || opName.includes('remove') || opName.includes('pop')) {
      return activeDS === 'stack' ? 'pop' : 'delete';
    }
    if (opName.includes('search') || opName.includes('find')) {
      return activeDS === 'searching' ? 'search' : 'search';
    }
    if (opName.includes('push')) return 'push';
    if (opName.includes('pop')) return 'pop';
    if (opName.includes('enqueue')) return 'enqueue';
    if (opName.includes('dequeue')) return 'dequeue';
    if (opName.includes('bfs') || opName.includes('traverse')) return 'bfs';
    if (opName.includes('sort')) return 'sort';
    return 'insert';
  };

  const opKey = getSnippetOpKey();
  const activeSnippet = codeSnippetsData[activeDS]?.[opKey]?.[activeLang] || '// No code snippet loaded';

  return (
    <aside className={`w-80 border-l h-screen flex flex-col overflow-y-auto custom-scrollbar z-20 shrink-0 select-none ${
      isDarkMode 
        ? 'bg-[#131A2E] border-[#1F2947] text-white' 
        : 'bg-white border-slate-200 text-slate-800'
    }`}>
      {/* Header */}
      <div className={`p-5 border-b ${isDarkMode ? 'border-[#1F2947]' : 'border-slate-200'}`}>
        <h2 className="text-sm font-bold flex items-center gap-2">
          <Info className="w-4.5 h-4.5 text-[#4F8CFF]" />
          Explanation Panel
        </h2>
        <p className="text-[10px] opacity-70 mt-0.5">
          Live step-by-step state & complexities
        </p>
      </div>

      <div className="flex-1 p-5 space-y-5">
        {/* Beginner Mode Concept Callout */}
        {beginnerMode && (
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#00D084]/20 to-[#00D084]/5 border border-[#00D084]/20 shadow-sm animate-fadeIn">
            <div className="flex items-center gap-1.5 text-[#00D084] font-extrabold text-xs mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Beginner Concept</span>
            </div>
            <p className="text-xs leading-relaxed font-semibold opacity-90">
              {dsInfo.beginnerExplanation}
            </p>
          </div>
        )}

        {/* Current Operation Info */}
        <div className={`border rounded-xl p-4 shadow-sm ${
          isDarkMode ? 'bg-[#0B1020] border-[#1F2947]' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className={`flex items-center justify-between border-b pb-2.5 mb-3.5 ${
            isDarkMode ? 'border-[#1F2947]' : 'border-slate-200'
          }`}>
            <div>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
                Current Operation
              </span>
              <span className="text-xs font-bold flex items-center gap-1.5 mt-0.5">
                <Terminal className="w-3.5 h-3.5 text-[#4F8CFF]" />
                {currentOp ? currentOp.operationName : 'Ready / Idle'}
              </span>
            </div>
            {currentOp && (
              <div className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                isDarkMode 
                  ? 'bg-[#131A2E] border-[#2A365C] text-[#4F8CFF]' 
                  : 'bg-white border-slate-200 text-indigo-600'
              }`}>
                {currentStepIndex + 1}/{currentOp.steps.length}
              </div>
            )}
          </div>

          {/* Step action details */}
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
              What Happened
            </span>
            <div className="min-h-[50px] flex flex-col justify-center">
              {currentStep ? (
                <>
                  <h4 className="text-xs font-bold text-[#00D084] mb-0.5">
                    {currentStep.title}
                  </h4>
                  <p className="text-[11px] leading-relaxed opacity-95">
                    {currentStep.whatHappened}
                  </p>
                </>
              ) : (
                <p className="text-[11px] text-slate-400 italic">
                  Choose an operation on the canvas (e.g. Insert, Push, Traverse) to view step-by-step animation details.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Complexity Card */}
        <div className={`border rounded-xl p-4 space-y-3 shadow-sm ${
          isDarkMode ? 'bg-[#0B1020] border-[#1F2947]' : 'bg-slate-50 border-slate-200'
        }`}>
          <h3 className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Layers2 className="w-3.5 h-3.5 text-[#4F8CFF]" />
            Efficiency & Complexity
          </h3>
          
          <div className="space-y-2">
            <div className={`flex items-center justify-between p-2 rounded-lg border ${
              isDarkMode ? 'bg-[#131A2E] border-[#1F2947]' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#4F8CFF]" />
                <span className="text-[10px] font-semibold text-slate-400">Time Complexity</span>
              </div>
              <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                isDarkMode ? 'bg-[#0B1020] border-[#1F2947]' : 'bg-slate-100 border-slate-200'
              }`}>
                {currentOp ? currentOp.timeComplexity : dsInfo.timeComplexityAvg.split('|')[0].trim()}
              </span>
            </div>

            <div className={`flex items-center justify-between p-2 rounded-lg border ${
              isDarkMode ? 'bg-[#131A2E] border-[#1F2947]' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#00D084]" />
                <span className="text-[10px] font-semibold text-slate-400">Space Complexity</span>
              </div>
              <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                isDarkMode ? 'bg-[#0B1020] border-[#1F2947]' : 'bg-slate-100 border-slate-200'
              }`}>
                {currentOp ? currentOp.spaceComplexity : dsInfo.spaceComplexityAvg}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Code Viewer Card */}
        {activeSnippet && (
          <div className={`border rounded-xl p-4 space-y-3 shadow-sm ${
            isDarkMode ? 'bg-[#0B1020] border-[#1F2947]' : 'bg-slate-50 border-slate-200'
          }`}>
            <h3 className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-[#4F8CFF]" />
              Live Implementation
            </h3>

            {/* Language tabs */}
            <div className="flex border-b border-slate-200 dark:border-[#1F2947] pb-1.5 gap-1.5 overflow-x-auto custom-scrollbar">
              {(['javascript', 'python', 'java', 'cpp'] as LangType[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setActiveLang(lang)}
                  className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase transition-all cursor-pointer ${
                    activeLang === lang
                      ? 'bg-[#4F8CFF] text-white'
                      : 'hover:bg-slate-200 dark:hover:bg-[#1B2544] opacity-75'
                  }`}
                >
                  {lang === 'javascript' ? 'JS' : lang === 'cpp' ? 'C++' : lang}
                </button>
              ))}
            </div>

            {/* Faux Code Editor */}
            <div className={`p-2.5 rounded-lg border text-[10px] overflow-x-auto custom-scrollbar font-mono leading-relaxed max-h-56 ${
              isDarkMode 
                ? 'bg-[#131A2E] border-[#2A365C] text-indigo-300' 
                : 'bg-white border-slate-200 text-indigo-900'
            }`}>
              <pre>{activeSnippet}</pre>
            </div>
          </div>
        )}

        {/* Real-Life Example */}
        <div className={`border rounded-xl p-4 space-y-1.5 shadow-sm ${
          isDarkMode ? 'bg-[#0B1020] border-[#1F2947]' : 'bg-slate-50 border-slate-200'
        }`}>
          <h3 className="text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#4F8CFF]" />
            Real-Life Example
          </h3>
          <p className="text-[11px] leading-relaxed opacity-85">
            {dsInfo.realLifeExample}
          </p>
        </div>
      </div>
    </aside>
  );
};
