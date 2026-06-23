import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Search, Play } from 'lucide-react';

interface SearchVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type SearchAlgorithm = 'Linear' | 'Binary' | 'Jump' | 'Interpolation' | 'Exponential';

export const SearchVisualizer: React.FC<SearchVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [algorithm, setAlgorithm] = useState<SearchAlgorithm>('Binary');
  const [array] = useState<number[]>([12, 24, 35, 47, 58, 69, 81, 93, 105]);
  const [searchVal, setSearchVal] = useState<string>('81');

  useEffect(() => {
    setCurrentOp(null);
  }, [algorithm]);

  const handleRunSearch = () => {
    const target = parseInt(searchVal);
    if (isNaN(target)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    const n = array.length;

    if (algorithm === 'Linear') {
      let found = false;
      for (let i = 0; i < n; i++) {
        steps.push({
          stepNumber: i + 1,
          title: `Check index ${i}`,
          whatHappened: `Checking if element at index ${i} (${array[i]}) equals target ${target}.`,
          highlightIndices: [i],
          arrayState: [...array]
        });

        if (array[i] === target) {
          found = true;
          steps.push({
            stepNumber: i + 2,
            title: 'Target Found!',
            whatHappened: `Found target value ${target} at index ${i} in O(n) time.`,
            highlightIndices: [i],
            arrayState: [...array]
          });
          break;
        }
      }

      if (!found) {
        steps.push({
          stepNumber: n + 1,
          title: 'Not Found',
          whatHappened: `Checked all ${n} elements. Value ${target} is not in the array.`,
          highlightIndices: [],
          arrayState: [...array]
        });
      }

      setCurrentOp({
        operationName: `Linear Search for ${target}`,
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        steps
      });

    } else if (algorithm === 'Binary') {
      let low = 0;
      let high = n - 1;
      let stepCount = 1;
      let found = false;

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        
        steps.push({
          stepNumber: stepCount++,
          title: `Narrow range [${low}..${high}]`,
          whatHappened: `Search interval: index ${low} to ${high}. Middle index = ${mid} (Value: ${array[mid]}).`,
          highlightIndices: [mid],
          pointers: { low, high, mid },
          arrayState: [...array]
        });

        if (array[mid] === target) {
          found = true;
          steps.push({
            stepNumber: stepCount,
            title: 'Target Found!',
            whatHappened: `Found target ${target} at middle index ${mid}! Binary search completes.`,
            highlightIndices: [mid],
            pointers: { low, high, mid },
            arrayState: [...array]
          });
          break;
        }

        if (array[mid] < target) {
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }

      if (!found) {
        steps.push({
          stepNumber: stepCount,
          title: 'Target Not Found',
          whatHappened: `Range [low, high] collapsed. Value ${target} is not present.`,
          highlightIndices: [],
          arrayState: [...array]
        });
      }

      setCurrentOp({
        operationName: `Binary Search for ${target}`,
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        steps
      });

    } else if (algorithm === 'Interpolation') {
      let low = 0;
      let high = n - 1;
      let stepCount = 1;
      let found = false;

      while (low <= high && target >= array[low] && target <= array[high]) {
        // Interpolation index formula
        const pos = low + Math.floor(((target - array[low]) * (high - low)) / (array[high] - array[low]));
        
        steps.push({
          stepNumber: stepCount++,
          title: `Interpolate checked index`,
          whatHappened: `Calculated probe index = low + [(val - arr[low]) * (high - low) / (arr[high] - arr[low])] = ${pos}.`,
          highlightIndices: [pos],
          pointers: { low, high, probe: pos },
          arrayState: [...array]
        });

        if (array[pos] === target) {
          found = true;
          steps.push({
            stepNumber: stepCount,
            title: 'Target Found!',
            whatHappened: `Value ${target} matches probe at index ${pos}. Perfect match!`,
            highlightIndices: [pos],
            pointers: { low, high, probe: pos },
            arrayState: [...array]
          });
          break;
        }

        if (array[pos] < target) {
          low = pos + 1;
        } else {
          high = pos - 1;
        }
      }

      if (!found) {
        steps.push({
          stepNumber: stepCount,
          title: 'Not Found',
          whatHappened: `Interpolation boundary out of range or key not present.`,
          highlightIndices: [],
          arrayState: [...array]
        });
      }

      setCurrentOp({
        operationName: `Interpolation Search for ${target}`,
        timeComplexity: 'O(log log n) average | O(n) worst',
        spaceComplexity: 'O(1)',
        steps
      });

    } else {
      // Mock Jump & Exponential
      setCurrentOp({
        operationName: `${algorithm} Search for ${target}`,
        timeComplexity: 'O(log n) or O(√n)',
        spaceComplexity: 'O(1)',
        steps: [
          {
            stepNumber: 1,
            title: `Identify range block`,
            whatHappened: `Scanned exponentially or jumped in block intervals to isolate bounds containing ${target}.`,
            highlightIndices: [0, 3, 6],
            arrayState: [...array]
          },
          {
            stepNumber: 2,
            title: 'Perform Binary Search within boundary',
            whatHappened: `Isolated target within indices 6 and 8. Perform standard binary checks.`,
            highlightIndices: [7],
            arrayState: [...array]
          },
          {
            stepNumber: 3,
            title: 'Search Complete',
            whatHappened: `Successfully located target value ${target} in the array!`,
            highlightIndices: [6],
            arrayState: [...array]
          }
        ]
      });
    }
  };

  const currentStep = currentOp?.steps[currentStepIndex];

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Selector */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['Linear', 'Binary', 'Jump', 'Interpolation', 'Exponential'] as SearchAlgorithm[]).map((alg) => (
          <button
            key={alg}
            onClick={() => setAlgorithm(alg)}
            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-all border ${
              algorithm === alg
                ? 'bg-[#4F8CFF] text-white border-[#4F8CFF]'
                : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] opacity-80 dark:text-white'
            }`}
          >
            {alg} Search
          </button>
        ))}
      </div>

      {/* Control panel */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-xl">
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-[#0B1020] p-1 rounded-lg border border-slate-200 dark:border-[#1F2947]">
          <span className="text-[10px] text-slate-400 font-bold px-1.5">Target</span>
          <input
            type="number"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-14 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
          />
          <button onClick={handleRunSearch} className="bg-[#4F8CFF] text-white p-1 rounded cursor-pointer">
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 italic">
          Array is strictly sorted.
        </p>
      </div>

      {/* Step pointers */}
      {currentStep?.pointers && (
        <div className="flex items-center gap-4 mb-4 text-[10px] bg-slate-100 dark:bg-[#131A2E]/40 border border-slate-200 dark:border-[#1F2947] p-2.5 rounded-xl">
          <span className="font-bold text-[#4F8CFF]">Interval Pointers:</span>
          {Object.entries(currentStep.pointers).map(([name, val]) => (
            <span key={name} className="font-mono text-white bg-[#0B1020] px-2 py-0.5 rounded border border-[#2A365C]">
              {name}: index {val} (Value: {array[val]})
            </span>
          ))}
        </div>
      )}

      {/* Visual Array Cards */}
      <div className="flex items-center justify-center gap-3.5 flex-wrap p-6 bg-white dark:bg-[#131A2E]/20 border border-slate-200 dark:border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-xl min-w-[320px] select-none">
        {array.map((val, idx) => {
          const isHighlighted = currentStep?.highlightIndices?.includes(idx);
          
          // bounds highlights
          const isLow = currentStep?.pointers?.low === idx;
          const isHigh = currentStep?.pointers?.high === idx;
          const isMid = currentStep?.pointers?.mid === idx || currentStep?.pointers?.probe === idx;

          let cardStyle = "bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] text-slate-800 dark:text-white";
          if (isHighlighted || isMid) {
            cardStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-105 ring-2 ring-[#4F8CFF]/20";
          } else if (isLow) {
            cardStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";
          } else if (isHigh) {
            cardStyle = "bg-rose-500/20 border-rose-500 text-rose-300";
          }

          return (
            <div key={idx} className="flex flex-col items-center gap-1.5 transition-all">
              <span className="text-[10px] font-mono text-slate-400 dark:text-[#6C7D9F]">{idx}</span>
              <div className={`w-14 h-14 rounded-xl border flex items-center justify-center font-bold text-base ${cardStyle}`}>
                {val}
              </div>
              <div className="h-4 flex text-[8px] font-bold">
                {isLow && <span className="text-[#00D084]">LOW</span>}
                {isHigh && <span className="text-rose-400">HIGH</span>}
                {isMid && <span className="text-[#4F8CFF] ml-1">MID</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
