import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Hash } from 'lucide-react';

interface HashTableVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

// 5 fixed buckets: 0 to 4. Each bucket holds an array of values (Chaining collision resolution)
export const HashTableVisualizer: React.FC<HashTableVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  // Base buckets: 0: [15], 1: [], 2: [22], 3: [], 4: [9]
  const [table, setTable] = useState<number[][]>([[15], [], [22], [], [9]]);
  const [insertVal, setInsertVal] = useState<string>('27');

  const handleInsert = () => {
    const val = parseInt(insertVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const hashIdx = val % 5;
    const isCollision = table[hashIdx].length > 0;

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Hash Function Calculation',
        whatHappened: `Calculating Hash Index using Modulo division: ${val} % 5 = ${hashIdx}.`,
        tempValue: val,
        tempPosition: 'hashing',
        arrayState: [...table]
      },
      {
        stepNumber: 2,
        title: `Step 2: Look up Bucket #${hashIdx}`,
        whatHappened: `Directly accessing Bucket #${hashIdx} in O(1) time. ${
          isCollision ? `Collision detected! Bucket already contains [${table[hashIdx].join(', ')}].` : 'Bucket is currently empty.'
        }`,
        tempValue: val,
        tempPosition: `bucket-${hashIdx}`,
        highlightIndices: [hashIdx],
        arrayState: [...table]
      }
    ];

    const newTable = table.map((bucket, idx) => idx === hashIdx ? [...bucket, val] : bucket);

    steps.push({
      stepNumber: 3,
      title: isCollision ? 'Step 3: Resolve Collision via Chaining' : 'Step 3: Insert into Bucket',
      whatHappened: isCollision 
        ? `Appended ${val} to the linked chain in Bucket #${hashIdx}.`
        : `Successfully placed ${val} into Bucket #${hashIdx}.`,
      tempValue: null,
      highlightIndices: [hashIdx],
      arrayState: newTable
    });

    steps.push({
      stepNumber: 4,
      title: 'Step 4: Operation Complete',
      whatHappened: `Successfully inserted ${val} into the Hash Table!`,
      tempValue: null,
      highlightIndices: [],
      arrayState: newTable
    });

    setCurrentOp({
      operationName: `Hash & Insert ${val}`,
      timeComplexity: 'O(1) Avg',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const displayTable = currentStep?.arrayState || table;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        setTable(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex items-center justify-center gap-6 mb-12 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-xl">
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Key Val</span>
          <input
            type="number"
            value={insertVal}
            onChange={(e) => setInsertVal(e.target.value)}
            placeholder="Val"
            className="w-16 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleInsert}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Hash & Insert</span>
          </button>
        </div>

        <div className="flex items-center gap-2 bg-[#0B1020] px-4 py-3 rounded-xl border border-[#1F2947]">
          <Hash className="w-4 h-4 text-[#00D084]" />
          <span className="text-xs font-mono font-bold text-white">f(x) = key % 5</span>
        </div>
      </div>

      {/* Main Canvas Visualization Area */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-[260px]">
        {/* Temporary hashing value */}
        <div className="h-20 mb-6 flex items-center justify-center w-full">
          {currentStep?.tempValue !== undefined && currentStep.tempValue !== null && (
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#4F8CFF] to-[#00D084] rounded-2xl text-white font-bold shadow-xl border border-white/20 animate-bounce">
              <div className="flex flex-col">
                <span className="text-[10px] opacity-90 uppercase tracking-wider">Hashing Key:</span>
                <span className="text-2xl font-mono">{currentStep.tempValue}</span>
              </div>
              <div className="h-8 w-[1px] bg-white/30 mx-1" />
              <div className="flex flex-col">
                <span className="text-[10px] opacity-90 uppercase tracking-wider">Calculated Bucket:</span>
                <span className="text-2xl font-mono text-yellow-300">#{currentStep.tempValue % 5}</span>
              </div>
            </div>
          )}
        </div>

        {/* Buckets Container */}
        <div className="flex flex-col gap-4 w-full max-w-2xl p-8 bg-[#131A2E]/40 border border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-2xl min-w-[360px]">
          {displayTable.map((bucket, idx) => {
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);

            let rowStyle = "bg-[#131A2E] border-[#2A365C]";
            if (isHighlighted) {
              rowStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/20 scale-102 z-10";
            }

            return (
              <div key={idx} className={`w-full p-4 rounded-2xl border-2 flex items-center gap-6 transition-all duration-300 ease-in-out ${rowStyle}`}>
                {/* Bucket Index */}
                <div className="w-24 flex items-center gap-2 bg-[#0B1020] px-3 py-2 rounded-xl border border-[#1F2947] shrink-0">
                  <span className="text-xs font-semibold text-[#8B98B8]">Bucket</span>
                  <span className="text-sm font-mono font-bold text-[#4F8CFF]">#{idx}</span>
                </div>

                {/* Values Chain */}
                <div className="flex items-center gap-3 flex-1 overflow-x-auto min-h-[44px]">
                  {bucket.length === 0 ? (
                    <span className="text-xs text-[#6C7D9F] italic">Empty Slot</span>
                  ) : (
                    bucket.map((val: number, vIdx: number) => (
                      <div key={vIdx} className="flex items-center gap-3 shrink-0">
                        <div className="bg-[#0B1020] border border-[#2A365C] text-white font-bold text-lg px-4 py-2 rounded-xl shadow">
                          {val}
                        </div>
                        {vIdx < bucket.length - 1 && (
                          <span className="text-[#8B98B8] font-mono text-xs">→</span>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
