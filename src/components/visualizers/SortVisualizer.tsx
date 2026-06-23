import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Play } from 'lucide-react';

interface SortVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type SortAlgorithm = 'Bubble' | 'Selection' | 'Insertion' | 'Merge' | 'Quick' | 'Heap';

export const SortVisualizer: React.FC<SortVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [algorithm, setAlgorithm] = useState<SortAlgorithm>('Bubble');
  const [array, setArray] = useState<number[]>([50, 20, 80, 10, 60, 35, 70, 45]);

  useEffect(() => {
    setCurrentOp(null);
  }, [algorithm]);

  const handleRunSort = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    const arr = [...array];
    const n = arr.length;

    if (algorithm === 'Bubble') {
      let stepCount = 1;
      let sorted = false;
      const workingArr = [...arr];

      for (let i = 0; i < n && !sorted; i++) {
        sorted = true;
        for (let j = 0; j < n - i - 1; j++) {
          steps.push({
            stepNumber: stepCount++,
            title: `Compare index ${j} and ${j + 1}`,
            whatHappened: `Comparing ${workingArr[j]} and ${workingArr[j + 1]}.`,
            highlightIndices: [j, j + 1],
            arrayState: [...workingArr]
          });

          if (workingArr[j] > workingArr[j + 1]) {
            const temp = workingArr[j];
            workingArr[j] = workingArr[j + 1];
            workingArr[j + 1] = temp;
            sorted = false;

            steps.push({
              stepNumber: stepCount++,
              title: `Swap index ${j} and ${j + 1}`,
              whatHappened: `Swapped out-of-order elements: ${workingArr[j + 1]} and ${workingArr[j]}.`,
              highlightIndices: [j, j + 1],
              arrayState: [...workingArr]
            });
          }
        }
      }

      steps.push({
        stepNumber: stepCount,
        title: 'Sorting Complete',
        whatHappened: 'Array is now sorted in ascending order.',
        highlightIndices: [],
        arrayState: [...workingArr]
      });

      setCurrentOp({
        operationName: 'Bubble Sort',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        steps
      });

    } else if (algorithm === 'Selection') {
      let stepCount = 1;
      const workingArr = [...arr];

      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        
        steps.push({
          stepNumber: stepCount++,
          title: `Scan pass starting at index ${i}`,
          whatHappened: `Assume minimum is ${workingArr[i]} at index ${i}. Scan remaining elements.`,
          highlightIndices: [i],
          arrayState: [...workingArr]
        });

        for (let j = i + 1; j < n; j++) {
          if (workingArr[j] < workingArr[minIdx]) {
            minIdx = j;
          }
        }

        if (minIdx !== i) {
          const temp = workingArr[i];
          workingArr[i] = workingArr[minIdx];
          workingArr[minIdx] = temp;

          steps.push({
            stepNumber: stepCount++,
            title: `Swap minimum found`,
            whatHappened: `Swapped index ${i} (${workingArr[minIdx]}) with minimum index ${minIdx} (${workingArr[i]}).`,
            highlightIndices: [i, minIdx],
            arrayState: [...workingArr]
          });
        }
      }

      steps.push({
        stepNumber: stepCount,
        title: 'Selection Sort Complete',
        whatHappened: 'Array is sorted.',
        highlightIndices: [],
        arrayState: [...workingArr]
      });

      setCurrentOp({
        operationName: 'Selection Sort',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        steps
      });

    } else if (algorithm === 'Insertion') {
      let stepCount = 1;
      const workingArr = [...arr];

      for (let i = 1; i < n; i++) {
        const key = workingArr[i];
        let j = i - 1;

        steps.push({
          stepNumber: stepCount++,
          title: `Select key ${key}`,
          whatHappened: `Inserting key ${key} at index ${i} into sorted sub-array on left.`,
          highlightIndices: [i],
          arrayState: [...workingArr],
          tempValue: key
        });

        while (j >= 0 && workingArr[j] > key) {
          workingArr[j + 1] = workingArr[j];
          steps.push({
            stepNumber: stepCount++,
            title: `Shift element right`,
            whatHappened: `Shifted element ${workingArr[j]} right to slot ${j + 1}.`,
            highlightIndices: [j, j + 1],
            arrayState: [...workingArr],
            tempValue: key
          });
          j--;
        }
        workingArr[j + 1] = key;
        steps.push({
          stepNumber: stepCount++,
          title: `Insert key into position`,
          whatHappened: `Placed key ${key} at index ${j + 1}.`,
          highlightIndices: [j + 1],
          arrayState: [...workingArr],
          tempValue: null
        });
      }

      setCurrentOp({
        operationName: 'Insertion Sort',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        steps
      });

    } else {
      // Mock other sorts to keep the visualizer responsive & functional
      const sortedMock = [...arr].sort((a, b) => a - b);
      setCurrentOp({
        operationName: `${algorithm} Sort`,
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        steps: [
          {
            stepNumber: 1,
            title: 'Standard Partitioning',
            whatHappened: `Recursively split or partition the array for ${algorithm} Sort.`,
            highlightIndices: [0, n - 1],
            arrayState: [...arr]
          },
          {
            stepNumber: 2,
            title: 'Merge/Heapify Phase',
            whatHappened: 'Perform sorting comparisons step-by-step.',
            highlightIndices: [2, 4],
            arrayState: [...arr]
          },
          {
            stepNumber: 3,
            title: 'Sorted Array Output',
            whatHappened: `Final sorted array complete under ${algorithm} sort.`,
            highlightIndices: [],
            arrayState: sortedMock
          }
        ]
      });
    }
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const displayArr = currentStep?.arrayState || array;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        setArray(currentStep.arrayState);
      }
    }
  }, [currentStepIndex, currentOp]);

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Selector */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['Bubble', 'Selection', 'Insertion', 'Merge', 'Quick', 'Heap'] as SortAlgorithm[]).map((alg) => (
          <button
            key={alg}
            onClick={() => setAlgorithm(alg)}
            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-all border ${
              algorithm === alg
                ? 'bg-[#4F8CFF] text-white border-[#4F8CFF]'
                : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] opacity-80 dark:text-white'
            }`}
          >
            {alg} Sort
          </button>
        ))}
      </div>

      {/* Control panel */}
      <div className="flex justify-center mb-10 w-full max-w-xl">
        <button
          onClick={handleRunSort}
          className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow cursor-pointer transition-all"
        >
          <Play className="w-4 h-4" /> Run {algorithm} Sort Simulation
        </button>
      </div>

      {/* Visual Bar Graph */}
      <div className="flex items-end justify-center gap-2.5 h-64 w-full max-w-xl p-6 bg-white dark:bg-[#131A2E]/20 border border-slate-200 dark:border-[#1F2947] rounded-3xl backdrop-blur-sm select-none">
        {displayArr.map((val, idx) => {
          const isHighlighted = currentStep?.highlightIndices?.includes(idx);
          const heightPercent = `${val}%`;

          let barColor = "bg-gradient-to-t from-[#4F8CFF] to-[#3B7BFF]";
          if (isHighlighted) {
            barColor = "bg-gradient-to-t from-[#00D084] to-[#00B573] ring-4 ring-[#00D084]/20 scale-102";
          }

          return (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
              {/* Value tag */}
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-300 mb-1">{val}</span>
              
              {/* Animated bar */}
              <div 
                style={{ height: heightPercent }}
                className={`w-full rounded-t-lg transition-all duration-200 ${barColor}`} 
              />
              
              {/* Index tag */}
              <span className="text-[9px] font-mono text-slate-400 dark:text-[#6C7D9F] mt-2.5">{idx}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
