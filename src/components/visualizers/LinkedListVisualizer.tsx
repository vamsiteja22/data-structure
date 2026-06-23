import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Search, Trash2, ArrowLeftRight, RefreshCw, Play } from 'lucide-react';

interface LinkedListVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type LLSubType = 'Singly' | 'Doubly' | 'Circular' | 'Circular Doubly';

export const LinkedListVisualizer: React.FC<LinkedListVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [subType, setSubType] = useState<LLSubType>('Singly');

  // List data states (stored as array of node values)
  const [list, setList] = useState<number[]>([10, 20, 30, 40]);
  const [valInput, setValInput] = useState<string>('25');
  const [idxInput, setIdxInput] = useState<string>('2');
  const [searchVal, setSearchVal] = useState<string>('30');

  useEffect(() => {
    setCurrentOp(null);
  }, [subType]);

  // Operations
  const handleInsert = () => {
    const val = parseInt(valInput);
    const idx = parseInt(idxInput);
    if (isNaN(val) || isNaN(idx) || idx < 0 || idx > list.length) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Traverse to insert index',
        whatHappened: `Traversing list to find position ${idx}.`,
        highlightIndices: [idx > 0 ? idx - 1 : 0],
        arrayState: [...list],
        tempValue: val
      }
    ];

    const nextList = [...list];
    nextList.splice(idx, 0, val);

    steps.push({
      stepNumber: 2,
      title: 'Step 2: Adjust pointers',
      whatHappened: idx === 0 
        ? `Make new node point to old head (${list[0] || 'null'}), then update head to new node.`
        : `Make new node point to next node (${list[idx] || 'null'}), then make node ${idx - 1} point to new node.`,
      highlightIndices: [idx],
      arrayState: nextList
    });

    setCurrentOp({
      operationName: `Insert ${val} at index ${idx}`,
      timeComplexity: idx === 0 ? 'O(1)' : 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handleDelete = () => {
    const idx = parseInt(idxInput);
    if (isNaN(idx) || idx < 0 || idx >= list.length) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Locate node to delete',
        whatHappened: `Traversing list to find node at index ${idx} (Value: ${list[idx]}).`,
        highlightIndices: [idx],
        arrayState: [...list]
      }
    ];

    const nextList = [...list];
    nextList.splice(idx, 1);

    steps.push({
      stepNumber: 2,
      title: 'Step 2: Unlink node',
      whatHappened: idx === 0 
        ? `Move HEAD to point to second node (${list[1] || 'null'}).`
        : `Make node ${idx - 1} point directly to node ${idx + 1 || 'null'}, bypassing node ${idx}.`,
      highlightIndices: [],
      arrayState: nextList
    });

    setCurrentOp({
      operationName: `Delete at index ${idx}`,
      timeComplexity: idx === 0 ? 'O(1)' : 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handleSearch = () => {
    const val = parseInt(searchVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    let found = false;

    for (let i = 0; i < list.length; i++) {
      steps.push({
        stepNumber: i + 1,
        title: `Check node ${i}`,
        whatHappened: `Checking if node at index ${i} (${list[i]}) matches target ${val}.`,
        highlightIndices: [i],
        arrayState: [...list]
      });

      if (list[i] === val) {
        found = true;
        steps.push({
          stepNumber: i + 2,
          title: 'Target Found!',
          whatHappened: `Found value ${val} at node index ${i}!`,
          highlightIndices: [i],
          arrayState: [...list]
        });
        break;
      }
    }

    if (!found) {
      steps.push({
        stepNumber: list.length + 1,
        title: 'Not Found',
        whatHappened: `Traversed all ${list.length} nodes. Value ${val} is not present.`,
        highlightIndices: [],
        arrayState: [...list]
      });
    }

    setCurrentOp({
      operationName: `Search for ${val}`,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handleReverse = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    const n = list.length;

    // Step-by-step reverse pointers list
    // pointers: { curr: i, prev: i-1 }
    for (let i = 0; i <= n; i++) {
      const reversedSoFar = [...list.slice(0, i)].reverse().concat(list.slice(i));
      steps.push({
        stepNumber: i + 1,
        title: i === n ? 'Reversal Complete' : `Reverse Node ${i}`,
        whatHappened: i === n 
          ? 'Successfully reversed all nodes. Updated head pointer to the old tail.'
          : `Point node ${i} (${list[i]}) backwards. Move prev and curr forward.`,
        highlightIndices: i === n ? [] : [i],
        pointers: i === n ? { head: n - 1 } : { prev: i - 1, curr: i, next: i + 1 },
        arrayState: i === n ? [...list].reverse() : reversedSoFar
      });
    }

    setCurrentOp({
      operationName: 'Reverse Linked List',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handleTraverse = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    for (let i = 0; i < list.length; i++) {
      steps.push({
        stepNumber: i + 1,
        title: `Traverse: Node ${i}`,
        whatHappened: `Visiting node ${i} with value ${list[i]}.`,
        highlightIndices: [i],
        arrayState: [...list],
        visitedNodes: list.slice(0, i + 1).map(x => x.toString())
      });
    }

    setCurrentOp({
      operationName: 'Traverse List',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  // Sync state on finish
  const currentStep = currentOp?.steps[currentStepIndex];

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState && !currentOp.operationName.startsWith('Search') && !currentOp.operationName.startsWith('Traverse')) {
        setList(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  // Layout Render helpers
  const displayList = currentStep?.arrayState || list;
  const isCircular = subType.includes('Circular');
  const isDoubly = subType.includes('Doubly');

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Sub-types bar */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['Singly', 'Doubly', 'Circular', 'Circular Doubly'] as LLSubType[]).map((t) => (
          <button
            key={t}
            onClick={() => setSubType(t)}
            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-all border ${
              subType === t
                ? 'bg-[#4F8CFF] text-white border-[#4F8CFF]'
                : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] opacity-80 dark:text-white'
            }`}
          >
            {t} List
          </button>
        ))}
      </div>

      {/* Control Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-10 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-3xl">
        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
          <span className="text-[10px] text-slate-400 font-bold px-1.5">Insert</span>
          <input
            type="number"
            value={valInput}
            onChange={(e) => setValInput(e.target.value)}
            className="w-12 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
          />
          <span className="text-[10px] text-slate-400">@ idx</span>
          <input
            type="number"
            value={idxInput}
            onChange={(e) => setIdxInput(e.target.value)}
            className="w-10 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
          />
          <button onClick={handleInsert} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white p-1 rounded cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
          <span className="text-[10px] text-slate-400 font-bold px-1.5">Delete</span>
          <input
            type="number"
            value={idxInput}
            onChange={(e) => setIdxInput(e.target.value)}
            className="w-10 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
          />
          <button onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white p-1 rounded cursor-pointer">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
          <span className="text-[10px] text-slate-400 font-bold px-1.5">Search</span>
          <input
            type="number"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-12 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
          />
          <button onClick={handleSearch} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white p-1 rounded cursor-pointer">
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-2">
          <button onClick={handleReverse} className="bg-[#00D084] hover:bg-[#00B573] text-[#0B1020] px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5" /> Reverse
          </button>
          <button onClick={handleTraverse} className="bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1">
            <Play className="w-3.5 h-3.5" /> Traverse
          </button>
        </div>
      </div>

      {/* Visual Canvas */}
      <div className="flex-1 w-full flex flex-col items-center justify-center p-4">
        {/* Pointer Debug log */}
        {currentStep?.pointers && (
          <div className="flex items-center gap-4 mb-4 text-[10px] bg-slate-100 dark:bg-[#131A2E]/40 border border-slate-200 dark:border-[#1F2947] p-2 rounded-xl">
            <span className="font-bold text-[#4F8CFF]">Step Pointer Positions:</span>
            {Object.entries(currentStep.pointers).map(([name, val]) => (
              <span key={name} className="font-mono text-white bg-[#0B1020] px-2 py-0.5 rounded border border-[#2A365C]">
                {name}: Node {val}
              </span>
            ))}
          </div>
        )}

        {/* Linked list visual blocks */}
        <div className="flex items-center gap-8 overflow-x-auto max-w-5xl p-6 bg-white dark:bg-[#131A2E]/30 border border-slate-200 dark:border-[#1F2947] rounded-3xl min-w-[360px] min-h-[160px] select-none justify-center">
          {displayList.map((val, idx) => {
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);
            
            // pointers highlights
            const isPrev = currentStep?.pointers?.prev === idx;
            const isCurr = currentStep?.pointers?.curr === idx;
            const isNext = currentStep?.pointers?.next === idx;

            let cardStyle = "bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] text-slate-800 dark:text-white";
            if (isHighlighted) cardStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-105";
            else if (isCurr) cardStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";
            else if (isPrev) cardStyle = "bg-rose-500/20 border-rose-500 text-rose-300";
            else if (isNext) cardStyle = "bg-amber-500/20 border-amber-500 text-amber-300";

            return (
              <div key={idx} className="flex items-center gap-4 relative shrink-0 transition-all">
                {/* Node Box */}
                <div className={`w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center relative font-bold text-sm transition-all ${cardStyle}`}>
                  {/* index tag */}
                  <span className="absolute top-1.5 left-2 text-[8px] font-mono text-slate-400">#{idx}</span>
                  
                  {/* Node content */}
                  <div className="text-base mt-2">{val}</div>
                  
                  {/* Next / Prev pointer visual slots */}
                  <div className="flex w-full justify-around mt-auto border-t border-slate-100 dark:border-[#2A365C] py-0.5 text-[8px] font-mono font-bold opacity-60">
                    {isDoubly && <span className="text-rose-400">prev</span>}
                    <span>next</span>
                  </div>
                </div>

                {/* Node Connection Pointer Lines */}
                {idx < displayList.length - 1 && (
                  <div className="flex flex-col gap-1 items-center shrink-0">
                    <span className="text-[10px] text-slate-400 font-extrabold select-none">
                      {isDoubly ? '⇄' : '→'}
                    </span>
                  </div>
                )}

                {/* Circular Return Pointer Line */}
                {isCircular && idx === displayList.length - 1 && (
                  <div className="absolute -bottom-8 left-10 w-full flex flex-col items-center gap-1 select-none">
                    <span className="text-[8px] font-black text-rose-500">
                      {isDoubly ? '⟲ (Circular Bidirectional Wrap)' : '⟳ (Circular Wrap)'}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
          {displayList.length === 0 && (
            <div className="text-xs text-slate-400 italic">Linked List is empty</div>
          )}
        </div>
      </div>
    </div>
  );
};
