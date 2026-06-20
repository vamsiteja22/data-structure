import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Search } from 'lucide-react';

interface TreeVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

// 7-element complete binary tree array representation (0=root, 1=L, 2=R, 3=LL, 4=LR, 5=RL, 6=RR)
// null means empty node spot
export const TreeVisualizer: React.FC<TreeVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  // Base BST: Root=20, L=10, R=30, LL=5, LR=15, RL=null, RR=null
  const [tree, setTree] = useState<(number | null)[]>([20, 10, 30, 5, 15, null, null]);
  const [insertVal, setInsertVal] = useState<string>('35');

  const handleInsert = () => {
    const val = parseInt(insertVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    let currIdx = 0;
    const newTree = [...tree];

    // Step 1: Start at root
    steps.push({
      stepNumber: 1,
      title: 'Step 1: Start at Root',
      whatHappened: `Preparing to insert ${val}. We begin comparison at the root node (${newTree[0]}).`,
      highlightIndices: [0],
      tempValue: val,
      tempPosition: 'root',
      arrayState: [...newTree]
    });

    // Traverse
    let stepCount = 2;
    while (currIdx < 7) {
      const currVal = newTree[currIdx];
      if (currVal === null) {
        // Found spot!
        newTree[currIdx] = val;
        steps.push({
          stepNumber: stepCount,
          title: `Step ${stepCount}: Found insertion point`,
          whatHappened: `Found an empty leaf position at index ${currIdx}.`,
          highlightIndices: [currIdx],
          tempValue: val,
          tempPosition: 'inserting',
          arrayState: [...newTree]
        });
        
        steps.push({
          stepNumber: stepCount + 1,
          title: `Step ${stepCount + 1}: Insert node & success`,
          whatHappened: `Successfully inserted ${val} into the Binary Search Tree!`,
          highlightIndices: [],
          tempValue: null,
          arrayState: [...newTree]
        });
        break;
      }

      if (val < currVal) {
        const nextIdx = 2 * currIdx + 1;
        if (nextIdx >= 7) {
          alert('Tree depth limit reached (Max 3 levels for clean visualization)');
          return;
        }
        steps.push({
          stepNumber: stepCount,
          title: `Step ${stepCount}: Traverse Left`,
          whatHappened: `Since ${val} < ${currVal}, we traverse to the left child (Index ${nextIdx}).`,
          highlightIndices: [nextIdx],
          tempValue: val,
          tempPosition: `idx-${nextIdx}`,
          arrayState: [...newTree]
        });
        currIdx = nextIdx;
      } else {
        const nextIdx = 2 * currIdx + 2;
        if (nextIdx >= 7) {
          alert('Tree depth limit reached (Max 3 levels for clean visualization)');
          return;
        }
        steps.push({
          stepNumber: stepCount,
          title: `Step ${stepCount}: Traverse Right`,
          whatHappened: `Since ${val} >= ${currVal}, we traverse to the right child (Index ${nextIdx}).`,
          highlightIndices: [nextIdx],
          tempValue: val,
          tempPosition: `idx-${nextIdx}`,
          arrayState: [...newTree]
        });
        currIdx = nextIdx;
      }
      stepCount++;
    }

    setCurrentOp({
      operationName: `Insert ${val} in BST`,
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handleInorder = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    // Inorder for indices 0..6: 3, 1, 4, 0, 5, 2, 6
    const order = [3, 1, 4, 0, 5, 2, 6];
    const steps: StepDetails[] = [];
    const visited: string[] = [];

    order.forEach((idx) => {
      const nodeVal = tree[idx];
      if (nodeVal !== null) {
        visited.push(nodeVal.toString());
        steps.push({
          stepNumber: steps.length + 1,
          title: `Step ${steps.length + 1}: Visit Node (${nodeVal})`,
          whatHappened: `Inorder traversal (Left -> Root -> Right). Visiting node ${nodeVal} at index ${idx}.`,
          highlightIndices: [idx],
          visitedNodes: [...visited],
          arrayState: [...tree]
        });
      }
    });

    steps.push({
      stepNumber: steps.length + 1,
      title: 'Step: Inorder Traversal Complete',
      whatHappened: `Successfully completed Inorder Traversal. Notice how the visited elements are in perfectly sorted ascending order!`,
      highlightIndices: [],
      visitedNodes: [...visited],
      arrayState: [...tree]
    });

    setCurrentOp({
      operationName: 'Inorder Traversal (Sorted)',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      steps
    });
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const displayTree = currentStep?.arrayState || tree;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState && currentOp.operationName.startsWith('Insert')) {
        setTree(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex flex-wrap items-center justify-center gap-6 mb-12 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-2xl">
        {/* Insert */}
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Insert</span>
          <input
            type="number"
            value={insertVal}
            onChange={(e) => setInsertVal(e.target.value)}
            placeholder="Val"
            className="w-16 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleInsert}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Insert BST</span>
          </button>
        </div>

        {/* Inorder */}
        <button
          onClick={handleInorder}
          className="bg-[#00D084] hover:bg-[#00B573] text-[#0B1020] px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-1.5 cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>Inorder Traversal</span>
        </button>
      </div>

      {/* Visited array bar */}
      {currentStep?.visitedNodes && (
        <div className="flex items-center gap-3 mb-8 bg-[#131A2E] px-6 py-3 rounded-2xl border border-[#1F2947] shadow-lg">
          <span className="text-xs font-bold text-[#00D084] uppercase tracking-wider">Visited Order:</span>
          <div className="flex items-center gap-2">
            {currentStep.visitedNodes.map((v, idx) => (
              <span key={idx} className="bg-[#0B1020] text-white font-mono font-bold px-3 py-1 rounded-lg border border-[#2A365C]">
                {v}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Main Canvas Visualization Area */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-[320px]">
        {/* Temporary floating node */}
        <div className="h-16 mb-4 flex items-center justify-center w-full">
          {currentStep?.tempValue !== undefined && currentStep.tempValue !== null && (
            <div className="flex items-center gap-3 px-6 py-2.5 bg-gradient-to-r from-[#4F8CFF] to-[#00D084] rounded-2xl text-white font-bold shadow-xl border border-white/20 animate-bounce">
              <span className="text-xs opacity-90 uppercase tracking-wider">Inserting:</span>
              <span className="text-2xl">{currentStep.tempValue}</span>
            </div>
          )}
        </div>

        {/* Stable Tree Grid Container */}
        <div className="flex flex-col items-center justify-center gap-8 w-full max-w-4xl p-8 bg-[#131A2E]/40 border border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-2xl min-w-[360px]">
          
          {/* Level 1: Root (0) */}
          <div className="flex justify-center w-full">
            {renderNode(0, displayTree[0], currentStep)}
          </div>

          {/* Level 2: Children (1, 2) */}
          <div className="flex justify-around w-3/4">
            {renderNode(1, displayTree[1], currentStep)}
            {renderNode(2, displayTree[2], currentStep)}
          </div>

          {/* Level 3: Grandchildren (3, 4, 5, 6) */}
          <div className="flex justify-between w-full px-4">
            {renderNode(3, displayTree[3], currentStep)}
            {renderNode(4, displayTree[4], currentStep)}
            {renderNode(5, displayTree[5], currentStep)}
            {renderNode(6, displayTree[6], currentStep)}
          </div>

        </div>
      </div>
    </div>
  );
};

// Helper to render tree node card
const renderNode = (idx: number, val: number | null, currentStep: StepDetails | undefined) => {
  const isHighlighted = currentStep?.highlightIndices?.includes(idx);
  const isVisited = val !== null && currentStep?.visitedNodes?.includes(val.toString());

  let nodeStyle = "bg-[#131A2E] border-[#2A365C] text-white";
  if (isHighlighted) {
    nodeStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/20 scale-110 z-10";
  } else if (isVisited) {
    nodeStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";
  }

  if (val === null) {
    nodeStyle = "bg-[#0B1020] border-dashed border-[#2A365C] text-[#6C7D9F] opacity-50";
  }

  return (
    <div className="flex flex-col items-center gap-2 transition-all duration-300 ease-in-out w-24">
      <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center font-bold text-lg transition-all duration-300 ease-in-out ${nodeStyle}`}>
        {val === null ? '∅' : val}
      </div>
      <span className="text-[11px] font-mono text-[#6C7D9F] bg-[#0B1020] px-2 py-0.5 rounded border border-[#1F2947]">
        idx: {idx}
      </span>
    </div>
  );
};
