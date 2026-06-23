import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Search, Trash2, Edit2, Play } from 'lucide-react';

interface ArrayVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type ArraySubType = '1D' | '2D' | 'Dynamic' | 'Jagged' | 'Sparse' | 'Circular';

export const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [subType, setSubType] = useState<ArraySubType>('1D');
  
  // Data states
  const [arr1D, setArr1D] = useState<number[]>([10, 20, 30, 40, 50]);
  const [arr2D, setArr2D] = useState<number[][]>([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ]);
  const [dynArr, setDynArr] = useState<{ elements: number[]; capacity: number }>({
    elements: [10, 20, 30],
    capacity: 4
  });
  const [jagged, setJagged] = useState<number[][]>([
    [10, 20, 30, 40],
    [50, 60],
    [70, 80, 90]
  ]);
  const [sparse, setSparse] = useState<number[][]>([
    [0, 5, 0, 0],
    [0, 0, 0, 8],
    [3, 0, 0, 0]
  ]);
  const [circArr, setCircArr] = useState<{ elements: (number | null)[]; head: number; tail: number }>({
    elements: [10, 20, 30, null, null, null],
    head: 0,
    tail: 2
  });

  // User input states
  const [valInput, setValInput] = useState<string>('25');
  const [idxInput, setIdxInput] = useState<string>('2');
  const [rowInput, setRowInput] = useState<string>('1');
  const [colInput, setColInput] = useState<string>('2');

  // Sync state on tab change
  useEffect(() => {
    setCurrentOp(null);
  }, [subType]);

  // 1. 1D Array Operations
  const handle1DInsert = () => {
    const val = parseInt(valInput);
    const idx = parseInt(idxInput);
    if (isNaN(val) || isNaN(idx) || idx < 0 || idx > arr1D.length) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Highlight insert index',
        whatHappened: `Target position is index ${idx}. We need to shift elements to make room.`,
        highlightIndices: [idx],
        arrayState: [...arr1D],
        tempValue: val
      }
    ];

    if (idx < arr1D.length) {
      const shifted = [...arr1D];
      shifted.splice(idx, 0, -999); // placeholder
      steps.push({
        stepNumber: 2,
        title: 'Step 2: Shift right',
        whatHappened: `Shifted elements from index ${idx} to the right to create a slot.`,
        highlightIndices: [idx],
        shiftingIndices: Array.from({ length: arr1D.length - idx }, (_, i) => idx + 1 + i),
        arrayState: shifted,
        tempValue: val
      });
    }

    const final = [...arr1D];
    final.splice(idx, 0, val);
    steps.push({
      stepNumber: steps.length + 1,
      title: 'Step 3: Insert element',
      whatHappened: `Placed ${val} at index ${idx}.`,
      highlightIndices: [idx],
      arrayState: final
    });

    setCurrentOp({
      operationName: `Insert ${val} @ idx ${idx}`,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  const handle1DDelete = () => {
    const idx = parseInt(idxInput);
    if (isNaN(idx) || idx < 0 || idx >= arr1D.length) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const temp = [...arr1D];
    temp[idx] = -888; // deleted placeholder

    const final = [...arr1D];
    final.splice(idx, 1);

    setCurrentOp({
      operationName: `Delete @ idx ${idx}`,
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Highlight target',
          whatHappened: `Identified value ${arr1D[idx]} at index ${idx} to be deleted.`,
          highlightIndices: [idx],
          arrayState: [...arr1D]
        },
        {
          stepNumber: 2,
          title: 'Step 2: Delete element',
          whatHappened: `Cleared value at index ${idx}. Now shifting subsequent elements to the left.`,
          highlightIndices: [idx],
          arrayState: temp
        },
        {
          stepNumber: 3,
          title: 'Step 3: Shift left & resize',
          whatHappened: `Shifted all elements left to fill the gap. Array size is now ${final.length}.`,
          highlightIndices: [],
          arrayState: final
        }
      ]
    });
  };

  const handle1DTraverse = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    const steps: StepDetails[] = [];
    
    for (let i = 0; i < arr1D.length; i++) {
      steps.push({
        stepNumber: i + 1,
        title: `Visit Index ${i}`,
        whatHappened: `Traversing: element at index ${i} is ${arr1D[i]}.`,
        highlightIndices: [i],
        arrayState: [...arr1D],
        visitedNodes: arr1D.slice(0, i + 1).map(x => x.toString())
      });
    }

    setCurrentOp({
      operationName: 'Traverse 1D Array',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  // 2. 2D Array Operations
  const handle2DTraverse = (mode: 'row' | 'col') => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    const steps: StepDetails[] = [];
    const visited: string[] = [];

    if (mode === 'row') {
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const val = arr2D[r][c];
          visited.push(val.toString());
          steps.push({
            stepNumber: steps.length + 1,
            title: `Row-Major: [${r}][${c}]`,
            whatHappened: `Visiting row ${r}, column ${c} (Value: ${val}).`,
            highlightIndices: [r * 3 + c],
            visitedNodes: [...visited]
          });
        }
      }
    } else {
      for (let c = 0; c < 3; c++) {
        for (let r = 0; r < 3; r++) {
          const val = arr2D[r][c];
          visited.push(val.toString());
          steps.push({
            stepNumber: steps.length + 1,
            title: `Col-Major: [${r}][${c}]`,
            whatHappened: `Visiting column ${c}, row ${r} (Value: ${val}).`,
            highlightIndices: [r * 3 + c],
            visitedNodes: [...visited]
          });
        }
      }
    }

    setCurrentOp({
      operationName: `${mode === 'row' ? 'Row' : 'Column'}-Major Traversal`,
      timeComplexity: 'O(r * c)',
      spaceComplexity: 'O(1)',
      steps
    });
  };

  // 3. Dynamic Array Operations
  const handleDynInsert = () => {
    const val = parseInt(valInput);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const currentSize = dynArr.elements.length;
    const currentCap = dynArr.capacity;

    const steps: StepDetails[] = [];

    if (currentSize < currentCap) {
      // Direct insertion
      const nextArr = [...dynArr.elements, val];
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Check capacity',
        whatHappened: `Size (${currentSize}) < Capacity (${currentCap}). We have enough pre-allocated space.`,
        arrayState: [...dynArr.elements],
        tempValue: val
      });
      steps.push({
        stepNumber: 2,
        title: 'Step 2: Direct Enqueue',
        whatHappened: `Appended ${val} into slot index ${currentSize} in O(1) time.`,
        highlightIndices: [currentSize],
        arrayState: nextArr
      });
    } else {
      // Doubles capacity!
      const doubleCap = currentCap * 2;
      const copiedArr = [...dynArr.elements];
      const finalArr = [...dynArr.elements, val];

      steps.push({
        stepNumber: 1,
        title: 'Step 1: Out of Bounds (Resize Required)',
        whatHappened: `Size (${currentSize}) equals Capacity (${currentCap}). We must double the capacity to ${doubleCap}!`,
        arrayState: [...dynArr.elements],
        tempValue: val
      });
      steps.push({
        stepNumber: 2,
        title: 'Step 2: Allocate New Array',
        whatHappened: `Allocated a new contiguous memory block of size ${doubleCap}.`,
        arrayState: [...copiedArr],
        tempValue: val,
        tempPosition: 'allocating'
      });
      steps.push({
        stepNumber: 3,
        title: 'Step 3: Copy elements',
        whatHappened: `Copied all existing ${currentSize} elements from the old array into the new array.`,
        arrayState: [...copiedArr],
        shiftingIndices: Array.from({ length: currentSize }, (_, i) => i)
      });
      steps.push({
        stepNumber: 4,
        title: 'Step 4: Append new element',
        whatHappened: `Placed value ${val} at the first empty slot (index ${currentSize}). Insert completes successfully!`,
        highlightIndices: [currentSize],
        arrayState: finalArr
      });
    }

    setCurrentOp({
      operationName: `Dynamic Push ${val}`,
      timeComplexity: currentSize >= currentCap ? 'O(n) amortized' : 'O(1)',
      spaceComplexity: 'O(n)',
      steps
    });
  };

  // 4. Circular Array Operations
  const handleCircularEnqueue = () => {
    const val = parseInt(valInput);
    if (isNaN(val)) return;

    // Check if full
    const nextTail = (circArr.tail + 1) % circArr.elements.length;
    if (nextTail === circArr.head) {
      alert('Circular Array is full!');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const nextElements = [...circArr.elements];
    nextElements[nextTail] = val;

    setCurrentOp({
      operationName: `Circular Enqueue ${val}`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Calculate tail wrap index',
          whatHappened: `Tail wraps around: next index = (tail + 1) % size = (${circArr.tail} + 1) % ${circArr.elements.length} = ${nextTail}.`,
          highlightIndices: [nextTail],
          arrayState: [...circArr.elements]
        },
        {
          stepNumber: 2,
          title: 'Step 2: Place element & update pointers',
          whatHappened: `Inserted value ${val} at index ${nextTail} and moved TAIL to index ${nextTail}.`,
          highlightIndices: [nextTail],
          arrayState: nextElements
        }
      ]
    });
  };

  // Apply final states of completed operations
  const currentStep = currentOp?.steps[currentStepIndex];

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      const finalState = currentStep?.arrayState;
      if (!finalState) return;

      // Clean indicators
      const clean = finalState.filter(x => x !== -999 && x !== -888);

      if (subType === '1D') {
        setArr1D(clean);
      } else if (subType === 'Dynamic') {
        const isResized = finalState.length > dynArr.capacity;
        setDynArr({
          elements: clean,
          capacity: isResized ? dynArr.capacity * 2 : dynArr.capacity
        });
      } else if (subType === 'Circular') {
        const nextTail = finalState.findIndex((v, i) => v !== null && (finalState[(i + 1) % finalState.length] === null));
        setCircArr({
          elements: finalState,
          head: circArr.head,
          tail: nextTail === -1 ? circArr.tail : nextTail
        });
      }
    }
  }, [currentStepIndex, currentOp]);

  // Layout renders
  const render1D = () => {
    const displayArr = currentStep?.arrayState || arr1D;
    return (
      <div className="flex flex-col items-center">
        {currentStep?.tempValue !== undefined && currentStep.tempValue !== null && (
          <div className="flex flex-col items-center mb-4 animate-bounce">
            <span className="text-[10px] font-bold text-[#4F8CFF] uppercase">New Value</span>
            <div className="w-14 h-12 bg-gradient-to-tr from-[#4F8CFF] to-[#00D084] rounded-xl flex items-center justify-center text-white font-bold text-sm shadow">
              {currentStep.tempValue}
            </div>
          </div>
        )}
        <div className="flex items-center gap-3.5 flex-wrap p-5 bg-[#131A2E]/30 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl backdrop-blur-sm">
          {displayArr.map((val, idx) => {
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);
            const isShifting = currentStep?.shiftingIndices?.includes(idx);
            const isEmpty = val === -999;
            const isDeleted = val === -888;

            let cardStyle = "bg-[#131A2E] border-[#2A365C] text-white";
            if (isHighlighted) cardStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-105";
            else if (isShifting) cardStyle = "bg-amber-500/20 border-amber-500 text-amber-300 translate-x-1";
            else if (isEmpty || isDeleted) cardStyle = "bg-slate-300 dark:bg-[#0B1020] border-dashed border-slate-400 text-slate-400 opacity-60";

            return (
              <div key={idx} className="flex flex-col items-center gap-1.5 transition-all">
                <span className="text-[10px] font-mono text-slate-400 dark:text-[#6C7D9F]">{idx}</span>
                <div className={`w-14 h-14 rounded-xl border flex items-center justify-center font-bold text-base ${cardStyle}`}>
                  {isEmpty ? '🈳' : isDeleted ? '❌' : val}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const render2D = () => {
    return (
      <div className="flex flex-col items-center gap-4">
        {currentStep?.visitedNodes && (
          <div className="flex items-center gap-2 mb-2 bg-[#131A2E]/40 p-2 px-4 rounded-xl border border-[#1F2947] max-w-md overflow-x-auto text-[10px]">
            <span className="font-bold text-[#00D084]">Traversal Log:</span>
            {currentStep.visitedNodes.map((v, i) => (
              <span key={i} className="bg-[#0B1020] px-2 py-0.5 rounded border border-[#2A365C] text-white">{v}</span>
            ))}
          </div>
        )}
        <div className="grid grid-cols-3 gap-3 p-5 bg-[#131A2E]/30 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl">
          {arr2D.map((row, rIdx) => 
            row.map((val, cIdx) => {
              const linearIdx = rIdx * 3 + cIdx;
              const isHighlighted = currentStep?.highlightIndices?.includes(linearIdx);
              return (
                <div key={linearIdx} className={`w-14 h-14 border rounded-xl flex flex-col items-center justify-center font-bold text-base transition-all ${
                  isHighlighted 
                    ? 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-105' 
                    : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
                }`}>
                  <span className="text-[8px] opacity-40 font-mono">[{rIdx}][{cIdx}]</span>
                  <span>{val}</span>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

  const renderDynamic = () => {
    const displayArr = currentStep?.arrayState || dynArr.elements;
    const isAllocating = currentStep?.tempPosition === 'allocating';
    const capToShow = isAllocating ? dynArr.capacity * 2 : dynArr.capacity;

    return (
      <div className="flex flex-col items-center gap-4 w-full">
        {/* Capacity Info header */}
        <div className="flex gap-4 mb-2 text-xs">
          <span className="bg-[#4F8CFF]/10 text-[#4F8CFF] px-3 py-1 rounded-full font-bold">
            Size: {displayArr.length}
          </span>
          <span className="bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full font-bold">
            Capacity: {capToShow}
          </span>
        </div>

        {/* Real Visual Blocks */}
        <div className="flex items-center gap-3 p-5 bg-[#131A2E]/30 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl">
          {Array.from({ length: capToShow }).map((_, idx) => {
            const val = displayArr[idx];
            const hasElement = val !== undefined;
            const isCopying = currentStep?.shiftingIndices?.includes(idx);
            const isJustAdded = currentStep?.highlightIndices?.includes(idx);

            let cardStyle = "border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white";
            if (isJustAdded) cardStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084] scale-105";
            else if (isCopying) cardStyle = "bg-amber-500/20 border-amber-500 text-amber-300 animate-pulse";
            else if (!hasElement) cardStyle = "border-dashed border-slate-300 dark:border-[#2A365C] opacity-40";

            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="text-[9px] font-mono text-slate-400 dark:text-[#6C7D9F]">{idx}</span>
                <div className={`w-12 h-12 rounded-lg border flex items-center justify-center font-bold text-sm transition-all ${cardStyle}`}>
                  {hasElement ? val : '∅'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderJagged = () => {
    return (
      <div className="flex flex-col gap-3 p-5 bg-[#131A2E]/30 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl">
        {jagged.map((row, rIdx) => (
          <div key={rIdx} className="flex items-center gap-3">
            <span className="text-[10px] font-mono w-14 text-slate-400">Row {rIdx} ({row.length} elements):</span>
            {row.map((val, cIdx) => (
              <div key={cIdx} className="w-12 h-12 rounded-lg border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] flex flex-col items-center justify-center dark:text-white font-bold text-sm">
                <span className="text-[8px] opacity-40">[{rIdx}][{cIdx}]</span>
                <span>{val}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  };

  const renderSparse = () => {
    return (
      <div className="flex flex-col items-center gap-6">
        <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Standard 3x4 Matrix</span>
        <div className="grid grid-cols-4 gap-2.5 p-4 border border-slate-200 dark:border-[#1F2947] rounded-xl">
          {sparse.map((row, rIdx) => 
            row.map((val, cIdx) => (
              <div key={`${rIdx}-${cIdx}`} className={`w-11 h-11 border rounded-lg flex items-center justify-center text-xs font-bold ${
                val !== 0 
                  ? 'bg-[#00D084]/10 border-[#00D084] text-[#00D084]' 
                  : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white opacity-40'
              }`}>
                {val}
              </div>
            ))
          )}
        </div>

        <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Compressed Representation (Coordinate List)</span>
        <div className="flex items-center gap-2 bg-[#131A2E]/40 p-3 rounded-xl border border-slate-200 dark:border-[#1F2947]">
          <div className="flex flex-col items-center text-xs font-mono gap-1 text-slate-400">
            <span>Row</span>
            <span>Col</span>
            <span>Val</span>
          </div>
          {sparse.flatMap((row, r) => 
            row.map((val, c) => val !== 0 ? (
              <div key={`${r}-${c}`} className="flex flex-col items-center text-xs font-mono font-bold border border-slate-300 dark:border-[#2A365C] px-2 py-1 bg-white dark:bg-[#0B1020] rounded text-white gap-1">
                <span className="text-[#4F8CFF]">{r}</span>
                <span className="text-amber-400">{c}</span>
                <span className="text-[#00D084]">{val}</span>
              </div>
            ) : null)
          )}
        </div>
      </div>
    );
  };

  const renderCircular = () => {
    const displayArr = currentStep?.arrayState || circArr.elements;
    const len = displayArr.length;
    const r = 80; // circle radius

    return (
      <div className="relative w-72 h-72 flex items-center justify-center p-5 bg-[#131A2E]/10 border border-slate-200 dark:border-[#1F2947] rounded-full">
        <svg className="absolute w-full h-full" viewBox="0 0 240 240">
          {displayArr.map((val, idx) => {
            const angle = (idx * 2 * Math.PI) / len - Math.PI / 2;
            const cx = 120 + r * Math.cos(angle);
            const cy = 120 + r * Math.sin(angle);
            
            const isHead = idx === circArr.head;
            const isTail = idx === circArr.tail;
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);

            let color = "#2A365C";
            let textColor = "#ffffff";
            if (isHighlighted) color = "#4F8CFF";
            else if (isHead) color = "#00D084";
            else if (isTail) color = "#e53e3e";

            return (
              <g key={idx} className="transition-all duration-300">
                {/* Node circle */}
                <circle cx={cx} cy={cy} r="18" fill={color} stroke="#1F2947" strokeWidth="2" />
                <text cx={cx} cy={cy} x={cx} y={cy + 4} textAnchor="middle" fill={textColor} fontSize="10" fontWeight="bold">
                  {val === null ? '∅' : val}
                </text>
                {/* Pointer tags */}
                {isHead && (
                  <text x={cx} y={cy - 22} textAnchor="middle" fill="#00D084" fontSize="8" fontWeight="bold">
                    H
                  </text>
                )}
                {isTail && (
                  <text x={cx} y={cy + 26} textAnchor="middle" fill="#e53e3e" fontSize="8" fontWeight="bold">
                    T
                  </text>
                )}
                {/* Index tag */}
                <text x={cx + 18} y={cy} textAnchor="start" fill="#6C7D9F" fontSize="8">
                  {idx}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Sub-type Select Buttons */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['1D', '2D', 'Dynamic', 'Jagged', 'Sparse', 'Circular'] as ArraySubType[]).map((t) => (
          <button
            key={t}
            onClick={() => setSubType(t)}
            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-all border ${
              subType === t
                ? 'bg-[#4F8CFF] text-white border-[#4F8CFF]'
                : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] opacity-80 dark:text-white'
            }`}
          >
            {t} Array
          </button>
        ))}
      </div>

      {/* Control Actions Panel */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-10 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-3xl">
        {subType === '1D' && (
          <>
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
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
              <button onClick={handle1DInsert} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white p-1 rounded cursor-pointer">
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
              <span className="text-[10px] text-slate-400 font-bold px-1.5">Delete</span>
              <input
                type="number"
                value={idxInput}
                onChange={(e) => setIdxInput(e.target.value)}
                className="w-10 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
              />
              <button onClick={handle1DDelete} className="bg-red-500 hover:bg-red-600 text-white p-1 rounded cursor-pointer">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <button onClick={handle1DTraverse} className="bg-[#00D084] hover:bg-[#00B573] text-[#0B1020] px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1">
              <Play className="w-3.5 h-3.5" /> Traverse
            </button>
          </>
        )}

        {subType === '2D' && (
          <div className="flex gap-3">
            <button onClick={() => handle2DTraverse('row')} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer">
              Row-Major Traversal
            </button>
            <button onClick={() => handle2DTraverse('col')} className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer">
              Column-Major Traversal
            </button>
          </div>
        )}

        {subType === 'Dynamic' && (
          <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
            <span className="text-[10px] text-slate-400 font-bold px-1.5">Push Back</span>
            <input
              type="number"
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              className="w-14 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handleDynInsert} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-3 py-1 rounded cursor-pointer text-xs font-bold">
              Push
            </button>
          </div>
        )}

        {subType === 'Circular' && (
          <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
            <span className="text-[10px] text-slate-400 font-bold px-1.5">Enqueue</span>
            <input
              type="number"
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              className="w-14 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handleCircularEnqueue} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-3 py-1 rounded cursor-pointer text-xs font-bold">
              Enqueue
            </button>
          </div>
        )}

        {['Jagged', 'Sparse'].includes(subType) && (
          <p className="text-xs text-slate-400 italic">
            Visual structural view. Select other array modes to trigger interactive state transformations.
          </p>
        )}
      </div>

      {/* Visual Canvas Area */}
      <div className="flex-1 w-full flex items-center justify-center p-4">
        {subType === '1D' && render1D()}
        {subType === '2D' && render2D()}
        {subType === 'Dynamic' && renderDynamic()}
        {subType === 'Jagged' && renderJagged()}
        {subType === 'Sparse' && renderSparse()}
        {subType === 'Circular' && renderCircular()}
      </div>
    </div>
  );
};
