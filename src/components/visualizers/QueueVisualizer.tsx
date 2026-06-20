import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { User, UserPlus, UserMinus } from 'lucide-react';

interface QueueVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

export const QueueVisualizer: React.FC<QueueVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  // Base line of people
  const [queue, setQueue] = useState<string[]>(['A', 'B', 'C', 'D']);
  const [personName, setPersonName] = useState<string>('E');

  const handleEnqueue = () => {
    if (!personName.trim()) return;
    if (queue.length >= 7) {
      alert('Queue line full! (Max 7 people for clear view)');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: New person arrives',
        whatHappened: `Person "${personName}" arrives and looks for the rear (end) of the line.`,
        tempValue: personName,
        tempPosition: 'arriving',
        arrayState: [...queue]
      },
      {
        stepNumber: 2,
        title: 'Step 2: Person joins rear',
        whatHappened: `Person "${personName}" steps into the line behind the current rear element.`,
        tempValue: null,
        highlightIndices: [queue.length],
        arrayState: [...queue, personName]
      },
      {
        stepNumber: 3,
        title: 'Step 3: Update REAR pointer',
        whatHappened: `The REAR pointer updates to index ${queue.length}. Enqueue complete in O(1) time!`,
        tempValue: null,
        highlightIndices: [],
        arrayState: [...queue, personName]
      }
    ];

    setCurrentOp({
      operationName: `Enqueue Person "${personName}"`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps
    });

    // Advance next default name (E -> F -> G...)
    const nextChar = String.fromCharCode(personName.charCodeAt(0) + 1);
    setPersonName(nextChar <= 'Z' ? nextChar : 'NEW');
  };

  const handleDequeue = () => {
    if (queue.length === 0) {
      alert('Queue is empty! Nobody to dequeue.');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const frontPerson = queue[0];
    const newQueue = queue.slice(1);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Highlight FRONT person',
        whatHappened: `Identified Person "${frontPerson}" at the front of the line to be served.`,
        highlightIndices: [0],
        arrayState: [...queue]
      },
      {
        stepNumber: 2,
        title: 'Step 2: Front person leaves',
        whatHappened: `Person "${frontPerson}" is served and steps out of the queue.`,
        tempValue: frontPerson,
        tempPosition: 'leaving',
        arrayState: newQueue
      },
      {
        stepNumber: 3,
        title: 'Step 3: Advance FRONT pointer',
        whatHappened: `The FRONT pointer now points to the next person in line. Dequeue complete!`,
        tempValue: null,
        highlightIndices: [],
        arrayState: newQueue
      }
    ];

    setCurrentOp({
      operationName: `Dequeue Person "${frontPerson}"`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const displayQueue = currentStep?.arrayState || queue;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        setQueue(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex items-center justify-center gap-6 mb-12 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-xl">
        {/* Enqueue */}
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Enqueue</span>
          <input
            type="text"
            maxLength={3}
            value={personName}
            onChange={(e) => setPersonName(e.target.value.toUpperCase())}
            placeholder="Name"
            className="w-16 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleEnqueue}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Enqueue</span>
          </button>
        </div>

        {/* Dequeue */}
        <button
          onClick={handleDequeue}
          className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 cursor-pointer"
        >
          <UserMinus className="w-4 h-4" />
          <span>Dequeue Front</span>
        </button>
      </div>

      {/* Main Canvas Visualization Area */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-[240px]">
        {/* Temporary arriving/leaving person */}
        <div className="h-20 mb-6 flex items-center justify-center w-full">
          {currentStep?.tempValue && (
            <div className={`flex flex-col items-center gap-1 p-4 rounded-2xl border-2 animate-bounce ${
              currentStep.tempPosition === 'leaving' 
                ? 'bg-amber-500/20 border-amber-500 text-amber-300' 
                : 'bg-[#00D084]/20 border-[#00D084] text-[#00D084]'
            }`}>
              <span className="text-[10px] font-bold uppercase tracking-wider">
                {currentStep.tempPosition === 'leaving' ? 'Leaving Queue:' : 'Arriving Person:'}
              </span>
              <div className="flex items-center gap-2 font-bold text-lg">
                <User className="w-5 h-5" />
                <span>{currentStep.tempValue}</span>
              </div>
            </div>
          )}
        </div>

        {/* Queue Line Container */}
        <div className="flex items-center justify-center gap-4 max-w-5xl p-8 bg-[#131A2E]/40 border-y-4 border-[#2A365C] rounded-3xl backdrop-blur-sm shadow-2xl min-w-[360px] min-h-[160px] overflow-x-auto">
          {displayQueue.length === 0 && (
            <div className="text-xs text-[#6C7D9F] italic my-4">Queue line is empty</div>
          )}

          {displayQueue.map((person, idx) => {
            const isFront = idx === 0;
            const isRear = idx === displayQueue.length - 1;
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);

            let personStyle = "bg-[#131A2E] border-[#2A365C] text-white";
            if (isHighlighted) {
              personStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/20 scale-105";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-3 relative transition-all duration-300 ease-in-out shrink-0">
                {/* Pointers / Indicators */}
                <div className="flex items-center gap-1 absolute -top-10">
                  {isFront && (
                    <span className="bg-amber-500 text-[#0B1020] text-[10px] font-bold px-2 py-0.5 rounded shadow uppercase">
                      FRONT
                    </span>
                  )}
                  {isRear && (
                    <span className="bg-[#4F8CFF] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow uppercase">
                      REAR
                    </span>
                  )}
                </div>

                {/* Person Card */}
                <div className={`w-24 h-28 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 font-bold text-xl transition-all duration-300 ease-in-out ${personStyle}`}>
                  <div className="p-2 rounded-full bg-[#0B1020] border border-[#1F2947]">
                    <User className="w-6 h-6 text-[#8B98B8]" />
                  </div>
                  <span className="text-base font-bold">{person}</span>
                </div>

                {/* Index info */}
                <span className="text-[11px] font-mono text-[#6C7D9F]">idx: {idx}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
