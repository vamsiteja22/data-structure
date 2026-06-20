import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Trash2, ArrowRight } from 'lucide-react';

interface LinkedListVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

export const LinkedListVisualizer: React.FC<LinkedListVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [list, setList] = useState<number[]>([10, 20, 30, 40]);
  const [insertVal, setInsertVal] = useState<string>('50');

  const handleInsertTail = () => {
    const val = parseInt(insertVal);
    if (isNaN(val)) return;

    if (list.length >= 6) {
      alert('List full! (Max 6 nodes for clean visualization)');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Create node',
        whatHappened: `Allocated memory for a new Node(${val}) with next pointer set to null.`,
        tempValue: val,
        tempPosition: 'created',
        arrayState: [...list]
      },
      {
        stepNumber: 2,
        title: 'Step 2: Move node near Tail',
        whatHappened: `Traversed to the last node (${list[list.length - 1]}) to prepare for linking.`,
        tempValue: val,
        tempPosition: 'moving',
        highlightIndices: [list.length - 1],
        arrayState: [...list]
      },
      {
        stepNumber: 3,
        title: 'Step 3: Connect pointer',
        whatHappened: `Updated Tail's next pointer to point to the new Node(${val}).`,
        tempValue: null,
        highlightIndices: [list.length - 1, list.length],
        arrayState: [...list, val]
      },
      {
        stepNumber: 4,
        title: 'Step 4: Highlight updated list',
        whatHappened: `Insert complete! New node is now the new Tail of the linked list.`,
        tempValue: null,
        highlightIndices: [],
        arrayState: [...list, val]
      }
    ];

    setCurrentOp({
      operationName: `Insert ${val} at Tail`,
      timeComplexity: 'O(n) / O(1) with Tail Pointer',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handleInsertHead = () => {
    const val = parseInt(insertVal);
    if (isNaN(val)) return;

    if (list.length >= 6) {
      alert('List full! (Max 6 nodes for clean visualization)');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Create node',
        whatHappened: `Allocated memory for a new Node(${val}).`,
        tempValue: val,
        tempPosition: 'created-head',
        arrayState: [...list]
      },
      {
        stepNumber: 2,
        title: 'Step 2: Connect pointer to current Head',
        whatHappened: `Set new Node(${val}).next = current Head(${list[0]}).`,
        tempValue: val,
        tempPosition: 'connecting-head',
        highlightIndices: [0],
        arrayState: [...list]
      },
      {
        stepNumber: 3,
        title: 'Step 3: Update Head pointer',
        whatHappened: `Updated Head reference to point to the new Node(${val}).`,
        tempValue: null,
        highlightIndices: [0],
        arrayState: [val, ...list]
      },
      {
        stepNumber: 4,
        title: 'Step 4: Highlight updated list',
        whatHappened: `Insert at Head complete in O(1) time!`,
        tempValue: null,
        highlightIndices: [],
        arrayState: [val, ...list]
      }
    ];

    setCurrentOp({
      operationName: `Insert ${val} at Head`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handleDeleteHead = () => {
    if (list.length === 0) {
      alert('List is empty!');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const deletedVal = list[0];
    const newList = list.slice(1);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Identify Head node',
        whatHappened: `Identified Head node (${deletedVal}) to be removed.`,
        highlightIndices: [0],
        arrayState: [...list]
      },
      {
        stepNumber: 2,
        title: 'Step 2: Advance Head pointer',
        whatHappened: `Updated Head reference to Head.next (${newList[0] || 'null'}).`,
        tempValue: deletedVal,
        tempPosition: 'deleting',
        arrayState: newList
      },
      {
        stepNumber: 3,
        title: 'Step 3: Disconnect old node',
        whatHappened: `Old head node is disconnected and freed from memory. Deletion complete!`,
        tempValue: null,
        highlightIndices: [],
        arrayState: newList
      }
    ];

    setCurrentOp({
      operationName: `Delete Head (${deletedVal})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const displayList = currentStep?.arrayState || list;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        setList(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex flex-wrap items-center justify-center gap-6 mb-12 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-2xl">
        {/* Inputs */}
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Val</span>
          <input
            type="number"
            value={insertVal}
            onChange={(e) => setInsertVal(e.target.value)}
            placeholder="Val"
            className="w-16 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleInsertTail}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Insert Tail</span>
          </button>
          <button
            onClick={handleInsertHead}
            className="bg-[#00D084] hover:bg-[#00B573] text-[#0B1020] px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Insert Head</span>
          </button>
        </div>

        {/* Delete Head */}
        <button
          onClick={handleDeleteHead}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Delete Head</span>
        </button>
      </div>

      {/* Main Canvas Visualization Area */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-[240px]">
        {/* Temporary floating node */}
        <div className="h-20 mb-6 flex items-center justify-center w-full">
          {currentStep?.tempValue !== undefined && currentStep.tempValue !== null && (
            <div className={`flex items-center gap-3 p-4 rounded-2xl border-2 animate-bounce ${
              currentStep.tempPosition === 'deleting'
                ? 'bg-red-500/20 border-red-500 text-red-300'
                : 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF]'
            }`}>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider mb-1">
                  {currentStep.tempPosition === 'deleting' ? 'Deleted Node:' : 'New Node:'}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 rounded-xl bg-[#131A2E] border border-[#2A365C] flex items-center justify-center font-bold text-white text-lg shadow">
                    {currentStep.tempValue}
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#8B98B8]" />
                  <span className="text-xs font-mono bg-[#0B1020] px-2 py-1 rounded border border-[#1F2947]">
                    {currentStep.tempPosition === 'connecting-head' ? `Head(${displayList[0]})` : 'null'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Linked List Container */}
        <div className="flex items-center justify-center max-w-5xl p-8 bg-[#131A2E]/40 border border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-2xl min-w-[360px] min-h-[160px] overflow-x-auto">
          {displayList.length === 0 && (
            <div className="text-xs text-[#6C7D9F] italic my-4">Linked List is empty (Head = null)</div>
          )}

          {displayList.map((val, idx) => {
            const isHead = idx === 0;
            const isTail = idx === displayList.length - 1;
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);

            let nodeStyle = "bg-[#131A2E] border-[#2A365C] text-white";
            if (isHighlighted) {
              nodeStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/20 scale-105";
            }

            return (
              <div key={idx} className="flex items-center shrink-0">
                {/* Node Box */}
                <div className="flex flex-col items-center gap-2 relative">
                  {/* Pointer Label */}
                  <div className="flex items-center gap-1 absolute -top-8">
                    {isHead && (
                      <span className="bg-[#00D084] text-[#0B1020] text-[10px] font-bold px-2 py-0.5 rounded shadow uppercase">
                        Head
                      </span>
                    )}
                    {isTail && (
                      <span className="bg-[#4F8CFF] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow uppercase">
                        Tail
                      </span>
                    )}
                  </div>

                  {/* Two-part Node Card (Data + Next Pointer) */}
                  <div className={`w-28 h-16 rounded-2xl border-2 flex items-center overflow-hidden font-bold transition-all duration-300 ease-in-out ${nodeStyle}`}>
                    <div className="flex-1 flex items-center justify-center text-xl">
                      {val}
                    </div>
                    <div className="w-8 h-full bg-[#0B1020] border-l border-[#2A365C] flex items-center justify-center text-[#8B98B8] text-xs font-mono">
                      ●
                    </div>
                  </div>
                  
                  <span className="text-[11px] font-mono text-[#6C7D9F]">Node #{idx}</span>
                </div>

                {/* Arrow to next node */}
                <div className="px-3 flex items-center text-[#4F8CFF]">
                  {isTail ? (
                    <span className="text-xs font-mono font-bold text-[#6C7D9F] bg-[#0B1020] px-2.5 py-1 rounded-lg border border-[#1F2947]">
                      null
                    </span>
                  ) : (
                    <ArrowRight className="w-6 h-6 text-[#4F8CFF] animate-pulse" />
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
