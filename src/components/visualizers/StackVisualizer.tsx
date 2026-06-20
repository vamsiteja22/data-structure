import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { ArrowDown, ArrowUp } from 'lucide-react';

interface StackVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

export const StackVisualizer: React.FC<StackVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  // Base state is bottom to top: [10, 20, 30, 40] where 40 is TOP
  const [stack, setStack] = useState<number[]>([10, 20, 30, 40]);
  const [pushVal, setPushVal] = useState<string>('50');

  const handlePush = () => {
    const val = parseInt(pushVal);
    if (isNaN(val)) return;

    if (stack.length >= 7) {
      alert('Stack full (Max 7 items for clear visualization)');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Create block',
        whatHappened: `Created a new block with value ${val} in memory, ready to push onto the stack.`,
        tempValue: val,
        tempPosition: 'created',
        arrayState: [...stack]
      },
      {
        stepNumber: 2,
        title: 'Step 2: Move block to top',
        whatHappened: `Moving block ${val} above the current top of the stack.`,
        tempValue: val,
        tempPosition: 'hovering',
        arrayState: [...stack]
      },
      {
        stepNumber: 3,
        title: 'Step 3: Highlight TOP',
        whatHappened: `The new block ${val} lands on top. The TOP pointer is updated to index ${stack.length}.`,
        tempValue: null,
        highlightIndices: [stack.length],
        arrayState: [...stack, val]
      },
      {
        stepNumber: 4,
        title: 'Step 4: Operation Complete',
        whatHappened: `Push successful! Stack size is now ${stack.length + 1}.`,
        tempValue: null,
        highlightIndices: [],
        arrayState: [...stack, val]
      }
    ];

    setCurrentOp({
      operationName: `Push ${val}`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handlePop = () => {
    if (stack.length === 0) {
      alert('Stack Underflow! No items to pop.');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const topIdx = stack.length - 1;
    const poppedVal = stack[topIdx];
    const newStack = stack.slice(0, topIdx);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Highlight TOP block',
        whatHappened: `Identified the top element at index ${topIdx} (${poppedVal}) to be popped.`,
        highlightIndices: [topIdx],
        arrayState: [...stack]
      },
      {
        stepNumber: 2,
        title: 'Step 2: Remove block',
        whatHappened: `Popping value ${poppedVal} off the stack.`,
        tempValue: poppedVal,
        tempPosition: 'popped',
        arrayState: newStack
      },
      {
        stepNumber: 3,
        title: 'Step 3: Update TOP pointer',
        whatHappened: `Top pointer moves down to index ${newStack.length - 1}. Pop complete!`,
        tempValue: null,
        highlightIndices: [],
        arrayState: newStack
      }
    ];

    setCurrentOp({
      operationName: `Pop (${poppedVal})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const displayStack = currentStep?.arrayState || stack;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        setStack(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  // Display stack reversed so TOP is at index 0 of display map
  const reversedStack = [...displayStack].reverse();

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex items-center justify-center gap-6 mb-8 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-xl">
        {/* Push */}
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Push</span>
          <input
            type="number"
            value={pushVal}
            onChange={(e) => setPushVal(e.target.value)}
            placeholder="Val"
            className="w-16 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handlePush}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer"
          >
            <ArrowDown className="w-4 h-4" />
            <span>Push</span>
          </button>
        </div>

        {/* Pop */}
        <button
          onClick={handlePop}
          className="bg-rose-500 hover:bg-rose-600 text-white px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
          <span>Pop Top</span>
        </button>
      </div>

      {/* Main Canvas Visualization Area */}
      <div className="relative flex flex-col items-center justify-end w-full min-h-[320px]">
        {/* Temporary floating block */}
        <div className="h-16 mb-4 flex items-center justify-center w-full">
          {currentStep?.tempValue !== undefined && currentStep.tempValue !== null && (
            <div className={`flex items-center gap-4 px-6 py-3 bg-gradient-to-r from-[#4F8CFF] to-[#00D084] rounded-2xl text-white font-bold shadow-xl border border-white/20 animate-bounce ${
              currentStep.tempPosition === 'popped' ? 'bg-gradient-to-r from-rose-500 to-amber-500' : ''
            }`}>
              <span className="text-xs opacity-90 uppercase tracking-wider">
                {currentStep.tempPosition === 'popped' ? 'Popped Value:' : 'New Block:'}
              </span>
              <span className="text-2xl">{currentStep.tempValue}</span>
            </div>
          )}
        </div>

        {/* Stack Container */}
        <div className="flex flex-col items-center justify-end w-64 border-b-4 border-x-4 border-[#2A365C] bg-[#131A2E]/40 rounded-b-3xl p-4 shadow-2xl backdrop-blur-sm min-h-[220px]">
          {reversedStack.length === 0 && (
            <div className="text-xs text-[#6C7D9F] italic my-10">Stack is empty</div>
          )}
          
          {reversedStack.map((val, revIdx) => {
            const actualIdx = displayStack.length - 1 - revIdx;
            const isTop = revIdx === 0;
            const isHighlighted = currentStep?.highlightIndices?.includes(actualIdx);

            let blockStyle = "bg-[#131A2E] border-[#2A365C] text-white";
            if (isHighlighted) {
              blockStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/20 scale-105";
            }

            return (
              <div key={actualIdx} className="w-full flex items-center my-1.5 group relative">
                {/* Pointer Badge */}
                {isTop && (
                  <div className="absolute -left-20 bg-[#00D084] text-[#0B1020] text-[10px] font-bold px-2 py-1 rounded-lg shadow-md uppercase tracking-wider flex items-center gap-1 animate-pulse">
                    <span>TOP</span>
                    <span>→</span>
                  </div>
                )}

                <div className={`w-full h-14 rounded-2xl border-2 flex items-center justify-between px-6 font-bold text-lg transition-all duration-300 ease-in-out ${blockStyle}`}>
                  <span className="text-xs text-[#6C7D9F] font-mono">#{actualIdx}</span>
                  <span>{val}</span>
                  <span className="w-6" /> {/* Balance flex */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
