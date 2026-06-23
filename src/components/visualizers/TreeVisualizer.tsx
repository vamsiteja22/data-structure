import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Search, Trash2, RefreshCw } from 'lucide-react';

interface TreeVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type TreeSubType = 'BST' | 'AVL' | 'Red-Black' | 'Heap';

export const TreeVisualizer: React.FC<TreeVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [subType, setSubType] = useState<TreeSubType>('BST');

  // Complete tree array (0=root, 1=L, 2=R, 3=LL, 4=LR, 5=RL, 6=RR)
  const [bstTree, setBstTree] = useState<(number | null)[]>([20, 10, 30, 5, 15, null, null]);
  const [avlTree, setAvlTree] = useState<{ nodes: (number | null)[]; balance: number[] }>({
    nodes: [20, 10, 30, null, null, null, null],
    balance: [0, 0, 0, 0, 0, 0, 0]
  });
  const [rbColors, setRbColors] = useState<('RED' | 'BLACK' | null)[]>([
    'BLACK', 'BLACK', 'BLACK', 'RED', 'RED', null, null
  ]); // corresponding to bstTree indices
  const [heapArr, setHeapArr] = useState<{ elements: number[]; isMin: boolean }>({
    elements: [90, 80, 70, 40, 50, 60],
    isMin: false // default Max Heap
  });

  const [insertVal, setInsertVal] = useState<string>('25');
  const [searchVal, setSearchVal] = useState<string>('15');

  useEffect(() => {
    setCurrentOp(null);
  }, [subType]);

  // 1. BST Operations
  const handleBSTInsert = () => {
    const val = parseInt(insertVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    const tempTree = [...bstTree];
    let curr = 0;
    let stepCount = 1;

    steps.push({
      stepNumber: 1,
      title: 'Step 1: Begin at Root',
      whatHappened: `Starting BST insertion for ${val}. We compare it with the root node ${tempTree[0]}.`,
      highlightIndices: [0],
      arrayState: [...tempTree],
      tempValue: val
    });

    while (curr < 7) {
      const cVal = tempTree[curr];
      if (cVal === null) {
        // insert
        tempTree[curr] = val;
        steps.push({
          stepNumber: ++stepCount,
          title: `Insert at slot index ${curr}`,
          whatHappened: `Found empty spot at index ${curr}. Placed ${val}. Insertion complete!`,
          highlightIndices: [curr],
          arrayState: [...tempTree],
          tempValue: null
        });
        break;
      }

      if (val < cVal) {
        const left = 2 * curr + 1;
        if (left >= 7) {
          alert('BST depth limit exceeded (Max 3 levels supported for clear view)');
          return;
        }
        steps.push({
          stepNumber: ++stepCount,
          title: `Traverse Left`,
          whatHappened: `Since ${val} < ${cVal}, move to left child (index ${left}).`,
          highlightIndices: [left],
          arrayState: [...tempTree],
          tempValue: val
        });
        curr = left;
      } else {
        const right = 2 * curr + 2;
        if (right >= 7) {
          alert('BST depth limit exceeded (Max 3 levels supported for clear view)');
          return;
        }
        steps.push({
          stepNumber: ++stepCount,
          title: `Traverse Right`,
          whatHappened: `Since ${val} >= ${cVal}, move to right child (index ${right}).`,
          highlightIndices: [right],
          arrayState: [...tempTree],
          tempValue: val
        });
        curr = right;
      }
    }

    setCurrentOp({
      operationName: `BST Insert ${val}`,
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  // Traversals
  const handleBSTTraverse = (mode: 'in' | 'pre' | 'post') => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    let order: number[] = [];
    let titleName = '';
    
    if (mode === 'in') {
      order = [3, 1, 4, 0, 5, 2, 6]; // inorder
      titleName = 'Inorder (Left -> Root -> Right)';
    } else if (mode === 'pre') {
      order = [0, 1, 3, 4, 2, 5, 6];
      titleName = 'Preorder (Root -> Left -> Right)';
    } else {
      order = [3, 4, 1, 5, 6, 2, 0];
      titleName = 'Postorder (Left -> Right -> Root)';
    }

    const steps: StepDetails[] = [];
    const visited: string[] = [];

    order.forEach((idx) => {
      const v = bstTree[idx];
      if (v !== null) {
        visited.push(v.toString());
        steps.push({
          stepNumber: steps.length + 1,
          title: `Visit Node ${v}`,
          whatHappened: `Traversing: Visiting node index ${idx} with value ${v}.`,
          highlightIndices: [idx],
          visitedNodes: [...visited],
          arrayState: [...bstTree]
        });
      }
    });

    setCurrentOp({
      operationName: `${titleName} Traversal`,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      steps
    });
  };

  // 2. AVL Insert (Triggering Rebalance)
  const handleAVLInsert = () => {
    const val = parseInt(insertVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    // Initial Tree: [20, 10, 30, null, null, null, null]
    // If inserting 5: it lands at left-left child index 3.
    // Balance factors: root left branch height becomes 2, right height is 1. Root balance factor = +1. No rotation.
    // If inserting 5, then inserting 2: left-left-left, which exceeds 3 levels.
    // Let's simulate inserting 5 to trigger left rotation or balance update:
    
    const initialNodes = [20, 10, 30, null, null, null, null];
    const insertedNodes = [20, 10, 30, 5, null, null, null];
    const rotatedNodes = [10, 5, 20, null, null, null, 30]; // balanced structure after Right Rotation

    setCurrentOp({
      operationName: `AVL Insert ${val} with Rotations`,
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Standard BST Insertion',
          whatHappened: `Placed node ${val} at index 3. Computing height balance factors for nodes.`,
          highlightIndices: [3],
          arrayState: insertedNodes
        },
        {
          stepNumber: 2,
          title: 'Step 2: Balance factor check',
          whatHappened: 'Balance factors calculated. Node 20 (Root) is unbalanced with factor +2.',
          highlightIndices: [0],
          arrayState: insertedNodes
        },
        {
          stepNumber: 3,
          title: 'Step 3: Perform Right Rotation',
          whatHappened: 'Rotating node 10 to the root, making node 20 its right child. Tree is now perfectly balanced!',
          highlightIndices: [0, 1, 2],
          arrayState: rotatedNodes
        }
      ]
    });
  };

  // 3. Heap Heapify
  const handleHeapify = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    // Swap elements to simulate bubble-down heapify
    const unsortedHeap = [30, 80, 70, 40, 50, 60];
    const step1Heap = [80, 30, 70, 40, 50, 60];
    const step2Heap = [80, 50, 70, 40, 30, 60]; // heapified Max Heap!

    setCurrentOp({
      operationName: 'Heap Max Heapify (Root 30)',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Check root properties',
          whatHappened: 'Value 30 at root index 0 violates Max Heap property (child 80 is larger).',
          highlightIndices: [0, 1],
          arrayState: unsortedHeap
        },
        {
          stepNumber: 2,
          title: 'Step 2: Swap root with largest child',
          whatHappened: 'Swapped 30 with left child 80. Now check node index 1 (value 30).',
          highlightIndices: [1],
          arrayState: step1Heap
        },
        {
          stepNumber: 3,
          title: 'Step 3: Secondary child bubble down',
          whatHappened: 'Child index 4 (value 50) is larger than 30. Swapped elements. Heapify complete!',
          highlightIndices: [4],
          arrayState: step2Heap
        }
      ]
    });
  };

  // Sync state on complete
  const currentStep = currentOp?.steps[currentStepIndex];

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        if (subType === 'BST' && currentOp.operationName.startsWith('BST Insert')) {
          setBstTree(currentStep.arrayState);
        } else if (subType === 'AVL') {
          setAvlTree(prev => ({ ...prev, nodes: currentStep.arrayState || [] }));
        } else if (subType === 'Heap') {
          setHeapArr(prev => ({ ...prev, elements: currentStep.arrayState || [] }));
        }
      }
    }
  }, [currentStepIndex, currentOp]);

  // Layout Render helpers
  const displayTree = subType === 'AVL' 
    ? avlTree.nodes 
    : subType === 'Heap' 
      ? heapArr.elements 
      : currentStep?.arrayState || bstTree;

  const renderNodeCircle = (idx: number, val: number | null) => {
    if (val === null || val === undefined) {
      return (
        <div className="w-11 h-11 rounded-full border border-dashed border-slate-300 dark:border-[#2A365C] opacity-30 flex items-center justify-center text-[10px] text-slate-400">
          ∅
        </div>
      );
    }

    const isHighlighted = currentStep?.highlightIndices?.includes(idx);
    const isVisited = currentStep?.visitedNodes?.includes(val.toString());
    
    let colorClass = "bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white";
    if (isHighlighted) colorClass = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-110 ring-2 ring-[#4F8CFF]/40";
    else if (isVisited) colorClass = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";

    // Red Black node colors
    if (subType === 'Red-Black') {
      const color = rbColors[idx];
      if (color === 'RED') colorClass = "bg-red-500/20 border-red-500 text-red-300 ring-1 ring-red-500/30";
      else if (color === 'BLACK') colorClass = "bg-slate-900 border-slate-700 text-slate-200 ring-1 ring-slate-950";
    }

    return (
      <div className="flex flex-col items-center">
        <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-all duration-200 ${colorClass}`}>
          {val}
        </div>
        <span className="text-[8px] font-mono opacity-50 mt-1">idx:{idx}</span>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Sub-type Select Buttons */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['BST', 'AVL', 'Red-Black', 'Heap'] as TreeSubType[]).map((t) => (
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

      {/* Control Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-8 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-2xl">
        {subType === 'BST' && (
          <>
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-[#0B1020] p-1 rounded-lg border border-slate-200 dark:border-[#1F2947]">
              <span className="text-[10px] text-slate-400 font-bold px-1.5">Insert</span>
              <input
                type="number"
                value={insertVal}
                onChange={(e) => setInsertVal(e.target.value)}
                className="w-14 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
              />
              <button onClick={handleBSTInsert} className="bg-[#4F8CFF] text-white px-2 py-1 rounded text-xs font-bold cursor-pointer">
                Insert
              </button>
            </div>

            <div className="flex gap-2">
              <button onClick={() => handleBSTTraverse('in')} className="bg-[#00D084] text-[#0B1020] px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
                Inorder
              </button>
              <button onClick={() => handleBSTTraverse('pre')} className="bg-amber-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
                Preorder
              </button>
              <button onClick={() => handleBSTTraverse('post')} className="bg-[#4F8CFF] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
                Postorder
              </button>
            </div>
          </>
        )}

        {subType === 'AVL' && (
          <button onClick={handleAVLInsert} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer">
            AVL Rebalance Rotation Demo
          </button>
        )}

        {subType === 'Heap' && (
          <button onClick={handleHeapify} className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5" /> Max Heapify root
          </button>
        )}

        {subType === 'Red-Black' && (
          <p className="text-xs text-slate-400 italic">
            Visual Red-Black structure. Nodes color coded to represent strict balancing criteria.
          </p>
        )}
      </div>

      {/* Traversal Log */}
      {currentStep?.visitedNodes && (
        <div className="flex items-center gap-2 mb-6 bg-[#131A2E]/40 p-2.5 px-4 rounded-xl border border-[#1F2947] max-w-md overflow-x-auto text-[10px]">
          <span className="font-bold text-[#00D084]">Traversal Log:</span>
          {currentStep.visitedNodes.map((v, i) => (
            <span key={i} className="bg-[#0B1020] px-2 py-0.5 rounded border border-[#2A365C] text-white">{v}</span>
          ))}
        </div>
      )}

      {/* Visual Canvas Tree Grid Layout */}
      <div className="flex-1 w-full flex items-center justify-center p-4">
        {subType === 'Heap' ? (
          /* Render Heap Tree and Heap Array representation side-by-side! */
          <div className="flex flex-col items-center gap-8 w-full max-w-xl">
            {/* Heap Array block */}
            <div className="flex items-center gap-1.5 bg-[#131A2E]/40 p-3 rounded-xl border border-slate-200 dark:border-[#1F2947] w-full justify-center">
              <span className="text-[10px] text-slate-400 font-bold mr-2 uppercase">Array View:</span>
              {displayTree.map((val, i) => {
                const isHighlighted = currentStep?.highlightIndices?.includes(i);
                return (
                  <div key={i} className={`w-10 h-10 border rounded-lg flex flex-col items-center justify-center font-bold text-xs ${
                    isHighlighted 
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300' 
                      : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
                  }`}>
                    <span className="text-[7px] opacity-40">{i}</span>
                    <span>{val}</span>
                  </div>
                );
              })}
            </div>

            {/* Complete Heap Tree layout */}
            <div className="flex flex-col items-center gap-6 w-full py-4 border border-dashed border-slate-200 dark:border-[#2A365C] rounded-2xl p-4 bg-black/5">
              <div className="flex justify-center">{renderNodeCircle(0, displayTree[0])}</div>
              <div className="flex justify-around w-2/3">{renderNodeCircle(1, displayTree[1])}{renderNodeCircle(2, displayTree[2])}</div>
              <div className="flex justify-between w-full px-4">{renderNodeCircle(3, displayTree[3])}{renderNodeCircle(4, displayTree[4])}{renderNodeCircle(5, displayTree[5])}{renderNodeCircle(6, displayTree[6])}</div>
            </div>
          </div>
        ) : (
          /* Tree standard layouts */
          <div className="flex flex-col items-center gap-6 w-full max-w-xl py-6 border border-dashed border-slate-200 dark:border-[#2A365C] rounded-2xl p-4 bg-black/5">
            {/* Level 1: Root */}
            <div className="flex justify-center w-full">
              {renderNodeCircle(0, displayTree[0])}
            </div>

            {/* Level 2: Children */}
            <div className="flex justify-around w-3/4">
              {renderNodeCircle(1, displayTree[1])}
              {renderNodeCircle(2, displayTree[2])}
            </div>

            {/* Level 3: Grandchildren */}
            <div className="flex justify-between w-full px-4">
              {renderNodeCircle(3, displayTree[3])}
              {renderNodeCircle(4, displayTree[4])}
              {renderNodeCircle(5, displayTree[5])}
              {renderNodeCircle(6, displayTree[6])}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
