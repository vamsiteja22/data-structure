import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Search, Trash2 } from 'lucide-react';

interface ArrayVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

export const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [elements, setElements] = useState<number[]>([10, 20, 30, 40]);
  const [insertVal, setInsertVal] = useState<string>('25');
  const [insertIdx, setInsertIdx] = useState<string>('2');
  const [searchVal, setSearchVal] = useState<string>('30');
  const [deleteIdx, setDeleteIdx] = useState<string>('1');

  // Trigger Insert Operation
  const handleInsert = () => {
    const val = parseInt(insertVal);
    const idx = parseInt(insertIdx);
    if (isNaN(val) || isNaN(idx) || idx < 0 || idx > elements.length) {
      alert(`Please enter valid value and index between 0 and ${elements.length}`);
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Highlight insertion position',
        whatHappened: `Target insertion index is ${idx}. We need to check if there is enough space and prepare to shift subsequent elements.`,
        highlightIndices: [idx],
        arrayState: [...elements],
        tempValue: val,
        tempPosition: 'holding'
      }
    ];

    // Step 2: Shift elements if needed
    if (idx < elements.length) {
      const shiftedArr = [...elements];
      // Insert placeholder for animation visual
      shiftedArr.splice(idx, 0, -999); // -999 represents empty slot
      steps.push({
        stepNumber: 2,
        title: 'Step 2: Shift elements to the right',
        whatHappened: `Shifted all elements from index ${idx} to ${elements.length - 1} one position to the right to make room for ${val}.`,
        highlightIndices: [idx],
        shiftingIndices: Array.from({ length: elements.length - idx }, (_, i) => idx + 1 + i),
        arrayState: shiftedArr,
        tempValue: val,
        tempPosition: 'ready'
      });
    }

    // Step 3: Insert new value
    const finalArr = [...elements];
    finalArr.splice(idx, 0, val);
    steps.push({
      stepNumber: 3,
      title: 'Step 3: Insert new value',
      whatHappened: `Placed new value ${val} directly into index ${idx}.`,
      highlightIndices: [idx],
      arrayState: finalArr,
      tempValue: null
    });

    // Step 4: Show completion message
    steps.push({
      stepNumber: 4,
      title: 'Step 4: Operation Complete',
      whatHappened: `Successfully inserted ${val} at index ${idx}. The array size has grown by 1.`,
      highlightIndices: [],
      arrayState: finalArr,
      tempValue: null
    });

    setCurrentOp({
      operationName: `Insert ${val} at Index ${idx}`,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  // Trigger Search Operation
  const handleSearch = () => {
    const val = parseInt(searchVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    let foundIdx = -1;

    for (let i = 0; i < elements.length; i++) {
      steps.push({
        stepNumber: i + 1,
        title: `Step ${i + 1}: Check Index ${i}`,
        whatHappened: `Checking if element at index ${i} (${elements[i]}) equals target ${val}.`,
        highlightIndices: [i],
        arrayState: [...elements]
      });

      if (elements[i] === val) {
        foundIdx = i;
        steps.push({
          stepNumber: i + 2,
          title: `Step ${i + 2}: Target Found!`,
          whatHappened: `Found target value ${val} at index ${i}. Search completed successfully in O(n) time.`,
          highlightIndices: [i],
          arrayState: [...elements]
        });
        break;
      }
    }

    if (foundIdx === -1) {
      steps.push({
        stepNumber: elements.length + 1,
        title: 'Step: Target Not Found',
        whatHappened: `Scanned all ${elements.length} elements. Target value ${val} is not present in the array.`,
        highlightIndices: [],
        arrayState: [...elements]
      });
    }

    setCurrentOp({
      operationName: `Linear Search for ${val}`,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  // Trigger Delete Operation
  const handleDelete = () => {
    const idx = parseInt(deleteIdx);
    if (isNaN(idx) || idx < 0 || idx >= elements.length) {
      alert(`Please enter a valid index between 0 and ${elements.length - 1}`);
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: `Step 1: Highlight target index ${idx}`,
        whatHappened: `Preparing to remove element ${elements[idx]} at index ${idx}.`,
        highlightIndices: [idx],
        arrayState: [...elements]
      }
    ];

    // Placeholder for deleted item
    const tempArr = [...elements];
    tempArr[idx] = -888; // -888 represents deleted blank slot
    steps.push({
      stepNumber: 2,
      title: 'Step 2: Remove element',
      whatHappened: `Removed element from index ${idx}. Now we need to shift remaining elements to fill the gap.`,
      highlightIndices: [idx],
      arrayState: tempArr
    });

    const finalArr = [...elements];
    finalArr.splice(idx, 1);
    steps.push({
      stepNumber: 3,
      title: 'Step 3: Shift remaining elements left',
      whatHappened: `Shifted elements to the left to preserve contiguous memory allocation.`,
      highlightIndices: [],
      shiftingIndices: Array.from({ length: finalArr.length - idx }, (_, i) => idx + i),
      arrayState: finalArr
    });

    steps.push({
      stepNumber: 4,
      title: 'Step 4: Deletion Complete',
      whatHappened: `Successfully removed element at index ${idx}.`,
      highlightIndices: [],
      arrayState: finalArr
    });

    setCurrentOp({
      operationName: `Delete at Index ${idx}`,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  // Keep elements updated with final state of completed ops
  const currentStep = currentOp?.steps[currentStepIndex];
  const displayArr = currentStep?.arrayState || elements;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState && !currentStep.arrayState.includes(-999) && !currentStep.arrayState.includes(-888)) {
        setElements(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex flex-wrap items-center justify-center gap-6 mb-12 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-4xl">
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
          <span className="text-xs text-[#6C7D9F]">@ idx</span>
          <input
            type="number"
            value={insertIdx}
            onChange={(e) => setInsertIdx(e.target.value)}
            placeholder="Idx"
            className="w-14 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleInsert}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white p-2 rounded-lg transition-all shadow-md cursor-pointer"
            title="Insert Element"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Search</span>
          <input
            type="number"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Val"
            className="w-16 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleSearch}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white p-2 rounded-lg transition-all shadow-md cursor-pointer"
            title="Search Element"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Delete */}
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Delete</span>
          <input
            type="number"
            value={deleteIdx}
            onChange={(e) => setDeleteIdx(e.target.value)}
            placeholder="Idx"
            className="w-14 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-all shadow-md cursor-pointer"
            title="Delete Element"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas Visualization Area */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-[240px]">
        {/* Temporary pending value card (if inserting) */}
        <div className="h-16 mb-6 flex items-center justify-center">
          {currentStep?.tempValue !== undefined && currentStep.tempValue !== null && (
            <div className="flex flex-col items-center animate-bounce">
              <span className="text-[11px] font-bold text-[#4F8CFF] uppercase tracking-wider mb-1">
                New Value
              </span>
              <div className="w-16 h-12 bg-gradient-to-tr from-[#4F8CFF] to-[#00D084] rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-[#4F8CFF]/30 border border-white/20">
                {currentStep.tempValue}
              </div>
            </div>
          )}
        </div>

        {/* Premium Array Cards Container */}
        <div className="flex items-center justify-center gap-4 flex-wrap max-w-4xl p-6 bg-[#131A2E]/50 border border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-2xl min-w-[320px]">
          {displayArr.map((val, idx) => {
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);
            const isShifting = currentStep?.shiftingIndices?.includes(idx);
            const isEmpty = val === -999;
            const isDeleted = val === -888;

            let cardStyle = "bg-[#131A2E] border-[#2A365C] text-white";
            if (isHighlighted) {
              cardStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/20 scale-105";
            } else if (isShifting) {
              cardStyle = "bg-amber-500/20 border-amber-500/50 text-amber-300 translate-x-2";
            }

            if (isEmpty || isDeleted) {
              cardStyle = "bg-[#0B1020] border-dashed border-[#2A365C] text-[#6C7D9F] opacity-60";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-2.5 transition-all duration-300 ease-in-out">
                {/* Index badge */}
                <div className="text-xs font-mono font-bold text-[#6C7D9F] bg-[#0B1020] px-2.5 py-1 rounded-lg border border-[#1F2947]">
                  {idx}
                </div>

                {/* Premium Card */}
                <div className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center font-bold text-xl transition-all duration-300 ease-in-out ${cardStyle}`}>
                  {isEmpty ? '🈳' : isDeleted ? '❌' : val}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
