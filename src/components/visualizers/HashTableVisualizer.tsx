import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Search, Trash2 } from 'lucide-react';

interface HashTableVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type HashSubType = 'Chaining' | 'Linear Probing' | 'Quadratic Probing' | 'Double Hashing';

export const HashTableVisualizer: React.FC<HashTableVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [subType, setSubType] = useState<HashSubType>('Chaining');

  // Buckets representation (size 5)
  // For chaining: array of arrays of numbers
  const [chainTable, setChainTable] = useState<number[][]>([
    [10],
    [],
    [12, 7],
    [3],
    []
  ]);

  // For open addressing: array of numbers or null
  const [probeTable, setProbeTable] = useState<(number | null)[]>([
    10, null, 12, 3, 7
  ]);

  const [keyInput, setKeyInput] = useState<string>('17');

  useEffect(() => {
    setCurrentOp(null);
  }, [subType]);

  // Operations
  const handleInsert = () => {
    const key = parseInt(keyInput);
    if (isNaN(key) || key < 0) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const hash1 = key % 5;
    const steps: StepDetails[] = [];

    if (subType === 'Chaining') {
      const nextChain = chainTable.map(row => [...row]);
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Compute Hash Key',
        whatHappened: `Hash index = key % size = ${key} % 5 = ${hash1}. Locate bucket ${hash1}.`,
        highlightIndices: [hash1],
        arrayState: chainTable as any
      });

      nextChain[hash1].unshift(key); // prepend to chain

      steps.push({
        stepNumber: 2,
        title: 'Step 2: Append to linked chain',
        whatHappened: `Placed key ${key} at the head of the chain at index ${hash1}. Collision resolved.`,
        highlightIndices: [hash1],
        arrayState: nextChain as any
      });

      setCurrentOp({
        operationName: `Hash Insert ${key}`,
        timeComplexity: 'O(1) average',
        spaceComplexity: 'O(1)',
        steps
      });
    } else {
      // Probing algorithms
      const table = [...probeTable];
      let i = 0;
      let currHash = hash1;
      let stepCount = 1;

      steps.push({
        stepNumber: stepCount,
        title: 'Step 1: Compute Primary Hash',
        whatHappened: `Primary hash = key % size = ${key} % 5 = ${hash1}. Check slot ${hash1}.`,
        highlightIndices: [hash1],
        arrayState: [...table] as any
      });

      while (i < 5) {
        if (subType === 'Linear Probing') {
          currHash = (hash1 + i) % 5;
        } else if (subType === 'Quadratic Probing') {
          currHash = (hash1 + i * i) % 5;
        } else if (subType === 'Double Hashing') {
          const hash2 = 3 - (key % 3);
          currHash = (hash1 + i * hash2) % 5;
        }

        const isSlotEmpty = table[currHash] === null;

        if (isSlotEmpty) {
          table[currHash] = key;
          steps.push({
            stepNumber: ++stepCount,
            title: `Found Empty Slot ${currHash}`,
            whatHappened: `Slot ${currHash} is empty. Placed key ${key}. Probing count: ${i}.`,
            highlightIndices: [currHash],
            arrayState: [...table] as any
          });
          break;
        } else {
          steps.push({
            stepNumber: ++stepCount,
            title: `Collision at Slot ${currHash}`,
            whatHappened: `Slot ${currHash} contains ${table[currHash]}. Calculate next probe.`,
            highlightIndices: [currHash],
            arrayState: [...table] as any
          });
        }
        i++;
      }

      if (i === 5) {
        alert('Hash Table Overflow! No empty slot found during probing.');
        return;
      }

      setCurrentOp({
        operationName: `${subType} Insert ${key}`,
        timeComplexity: 'O(1) average',
        spaceComplexity: 'O(1)',
        steps
      });
    }
  };

  const currentStep = currentOp?.steps[currentStepIndex];

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        if (subType === 'Chaining') {
          setChainTable(currentStep.arrayState as any);
        } else {
          setProbeTable(currentStep.arrayState as any);
        }
      }
    }
  }, [currentStepIndex, currentOp]);

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Selector */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['Chaining', 'Linear Probing', 'Quadratic Probing', 'Double Hashing'] as HashSubType[]).map((t) => (
          <button
            key={t}
            onClick={() => setSubType(t)}
            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-all border ${
              subType === t
                ? 'bg-[#4F8CFF] text-white border-[#4F8CFF]'
                : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] opacity-80 dark:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Control panel */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-xl">
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-[#0B1020] p-1 rounded-lg border border-slate-200 dark:border-[#1F2947]">
          <span className="text-[10px] text-slate-400 font-bold px-1.5">Key</span>
          <input
            type="number"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            className="w-14 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
          />
          <button onClick={handleInsert} className="bg-[#4F8CFF] text-white p-1 rounded cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 italic">
          Size is fixed to 5. Primary hash: <span className="font-bold text-indigo-400">key % 5</span>.
        </p>
      </div>

      {/* Visual Canvas Table */}
      <div className="flex-1 w-full flex items-center justify-center p-4">
        {subType === 'Chaining' ? (
          /* Render Chaining table (rows with chains of nodes extending to the right) */
          <div className="flex flex-col gap-4 w-full max-w-lg p-6 bg-white dark:bg-[#131A2E]/20 border border-slate-200 dark:border-[#1F2947] rounded-2xl">
            {chainTable.map((row, idx) => {
              const isHighlighted = currentStep?.highlightIndices?.includes(idx);
              return (
                <div key={idx} className="flex items-center gap-3">
                  {/* Bucket Header */}
                  <div className={`w-14 h-11 border rounded-lg flex flex-col items-center justify-center font-bold text-xs shrink-0 ${
                    isHighlighted 
                      ? 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF]' 
                      : 'bg-slate-100 dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
                  }`}>
                    <span className="text-[8px] opacity-40 font-mono">Bucket</span>
                    <span>#{idx}</span>
                  </div>

                  {/* Arrow connector if chain exists */}
                  <span className="text-slate-400 font-bold shrink-0">→</span>

                  {/* Node chains */}
                  <div className="flex items-center gap-2 overflow-x-auto">
                    {row.map((val, nIdx) => (
                      <div key={nIdx} className="flex items-center gap-2 shrink-0">
                        <div className="w-11 h-11 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E]/60 text-slate-800 dark:text-white rounded-lg flex items-center justify-center font-bold text-xs">
                          {val}
                        </div>
                        {nIdx < row.length - 1 && <span className="text-slate-400">→</span>}
                      </div>
                    ))}
                    {row.length === 0 && <span className="text-[10px] text-slate-400 italic">null</span>}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Render Open Addressing probed array (sequential boxes) */
          <div className="flex gap-2.5 p-6 bg-white dark:bg-[#131A2E]/20 border border-slate-200 dark:border-[#1F2947] rounded-2xl w-full max-w-lg">
            {probeTable.map((val, idx) => {
              const isHighlighted = currentStep?.highlightIndices?.includes(idx);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-[10px] font-mono text-slate-400">Idx {idx}</span>
                  <div className={`w-full h-14 border rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                    isHighlighted 
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 scale-102 ring-2 ring-amber-500/30' 
                      : val === null 
                        ? 'border-dashed border-slate-200 dark:border-[#2A365C]/40 opacity-40 text-slate-400' 
                        : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
                  }`}>
                    {val !== null ? val : '∅'}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
