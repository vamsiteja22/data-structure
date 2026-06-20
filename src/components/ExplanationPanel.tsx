import React from 'react';
import { DSType, OperationState } from '../types';
import { dsContentData } from '../data/dsContent';
import { 
  Terminal, 
  Clock, 
  Database, 
  BookOpen, 
  Sparkles,
  Info,
  Layers2
} from 'lucide-react';

interface ExplanationPanelProps {
  activeDS: DSType;
  currentOp: OperationState | null;
  currentStepIndex: number;
  beginnerMode: boolean;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  activeDS,
  currentOp,
  currentStepIndex,
  beginnerMode
}) => {
  const dsInfo = dsContentData[activeDS];
  const currentStep = currentOp?.steps[currentStepIndex];

  return (
    <aside className="w-80 bg-[#131A2E] border-l border-[#1F2947] h-screen flex flex-col overflow-y-auto custom-scrollbar z-20 shrink-0 select-none">
      {/* Header */}
      <div className="p-6 border-b border-[#1F2947]">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Info className="w-5 h-5 text-[#4F8CFF]" />
          Explanation Panel
        </h2>
        <p className="text-xs text-[#8B98B8] mt-1">
          Live step-by-step state & complexities
        </p>
      </div>

      <div className="flex-1 p-6 space-y-6">
        {/* Beginner Mode Concept Callout */}
        {beginnerMode && (
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#00D084]/20 to-[#00D084]/5 border border-[#00D084]/30 shadow-lg">
            <div className="flex items-center gap-2 text-[#00D084] font-bold text-sm mb-2">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Beginner Concept</span>
            </div>
            <p className="text-xs text-slate-100 leading-relaxed font-medium">
              {dsInfo.beginnerExplanation}
            </p>
          </div>
        )}

        {/* Current Operation Info */}
        <div className="bg-[#0B1020] border border-[#1F2947] rounded-2xl p-5 shadow-inner">
          <div className="flex items-center justify-between border-b border-[#1F2947] pb-3 mb-4">
            <div>
              <span className="text-[11px] font-semibold text-[#6C7D9F] uppercase tracking-wider block">
                Current Operation
              </span>
              <span className="text-sm font-bold text-white flex items-center gap-1.5 mt-1">
                <Terminal className="w-4 h-4 text-[#4F8CFF]" />
                {currentOp ? currentOp.operationName : 'Ready / Idle'}
              </span>
            </div>
            {currentOp && (
              <div className="bg-[#131A2E] px-2.5 py-1 rounded-lg border border-[#2A365C] text-xs font-semibold text-[#4F8CFF]">
                Step {currentStepIndex + 1} / {currentOp.steps.length}
              </div>
            )}
          </div>

          {/* Step action details */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold text-[#6C7D9F] uppercase tracking-wider block">
              What Happened
            </span>
            <div className="min-h-[60px] flex flex-col justify-center">
              {currentStep ? (
                <>
                  <h4 className="text-sm font-semibold text-[#00D084] mb-1">
                    {currentStep.title}
                  </h4>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {currentStep.whatHappened}
                  </p>
                </>
              ) : (
                <p className="text-xs text-[#8B98B8] italic">
                  Choose an operation on the canvas (e.g. Insert, Push, Traverse) to view step-by-step animation explanations.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Complexity Card */}
        <div className="bg-[#0B1020] border border-[#1F2947] rounded-2xl p-5 space-y-4 shadow-inner">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Layers2 className="w-4 h-4 text-[#4F8CFF]" />
            Efficiency & Complexity
          </h3>
          
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between p-2.5 bg-[#131A2E] rounded-xl border border-[#1F2947]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#4F8CFF]" />
                <span className="text-xs font-medium text-[#8B98B8]">Time Complexity</span>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-[#0B1020] px-2 py-1 rounded border border-[#1F2947]">
                {currentOp ? currentOp.timeComplexity : dsInfo.timeComplexityAvg.split('|')[0]}
              </span>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-[#131A2E] rounded-xl border border-[#1F2947]">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#00D084]" />
                <span className="text-xs font-medium text-[#8B98B8]">Space Complexity</span>
              </div>
              <span className="text-xs font-mono font-bold text-white bg-[#0B1020] px-2 py-1 rounded border border-[#1F2947]">
                {currentOp ? currentOp.spaceComplexity : dsInfo.spaceComplexityAvg}
              </span>
            </div>
          </div>
        </div>

        {/* Real-Life Example */}
        <div className="bg-[#0B1020] border border-[#1F2947] rounded-2xl p-5 space-y-2 shadow-inner">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#4F8CFF]" />
            Real-Life Example
          </h3>
          <p className="text-xs text-[#8B98B8] leading-relaxed pt-1">
            {dsInfo.realLifeExample}
          </p>
        </div>
      </div>
    </aside>
  );
};
