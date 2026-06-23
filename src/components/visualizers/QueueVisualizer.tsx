import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { ArrowLeftRight, User, UserMinus, UserPlus } from 'lucide-react';

interface QueueVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type QueueSubType = 'Linear' | 'Circular' | 'Priority' | 'Deque' | 'Input Restricted' | 'Output Restricted';

interface PriorityItem {
  value: string;
  priority: number;
}

export const QueueVisualizer: React.FC<QueueVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [subType, setSubType] = useState<QueueSubType>('Linear');

  // Queue states
  const [linearQ, setLinearQ] = useState<string[]>(['A', 'B', 'C']);
  const [circQ, setCircQ] = useState<{ arr: (string | null)[]; head: number; tail: number }>({
    arr: ['A', 'B', 'C', null, null, null],
    head: 0,
    tail: 2
  });
  const [priorityQ, setPriorityQ] = useState<PriorityItem[]>([
    { value: 'B', priority: 2 },
    { value: 'A', priority: 5 },
    { value: 'C', priority: 8 }
  ]);
  const [dequeQ, setDequeQ] = useState<string[]>(['M', 'N', 'O']);

  const [valInput, setValInput] = useState<string>('X');
  const [priorityInput, setPriorityInput] = useState<string>('3');

  useEffect(() => {
    setCurrentOp(null);
  }, [subType]);

  // 1. Linear Queue Operations
  const handleLinearEnqueue = () => {
    if (linearQ.length >= 6) {
      alert('Linear Queue Full!');
      return;
    }
    const val = valInput.trim().toUpperCase() || 'X';
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const nextQ = [...linearQ, val];
    setCurrentOp({
      operationName: `Enqueue Rear (${val})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Point to REAR + 1',
          whatHappened: `Target location for enqueue is index ${linearQ.length} (directly behind tail element).`,
          highlightIndices: [linearQ.length],
          arrayState: [...linearQ],
          tempValue: val
        },
        {
          stepNumber: 2,
          title: 'Step 2: Append & update REAR',
          whatHappened: `Placed "${val}" at rear of queue line. REAR pointer updates.`,
          highlightIndices: [linearQ.length],
          arrayState: nextQ
        }
      ]
    });
  };

  const handleLinearDequeue = () => {
    if (linearQ.length === 0) return;
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const served = linearQ[0];
    const nextQ = linearQ.slice(1);

    setCurrentOp({
      operationName: `Dequeue Front (${served})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Highlight FRONT',
          whatHappened: `Identified front element "${served}" at index 0 to dequeue.`,
          highlightIndices: [0],
          arrayState: [...linearQ]
        },
        {
          stepNumber: 2,
          title: 'Step 2: Serve & Shift',
          whatHappened: `Dequeued "${served}". The next element becomes the new FRONT.`,
          arrayState: nextQ,
          tempValue: served,
          tempPosition: 'leaving'
        }
      ]
    });
  };

  // 2. Circular Queue Operations
  const handleCircularEnqueue = () => {
    const nextTail = (circQ.tail + 1) % circQ.arr.length;
    if (nextTail === circQ.head) {
      alert('Circular Queue is full!');
      return;
    }
    const val = valInput.trim().toUpperCase() || 'X';
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const nextArr = [...circQ.arr];
    nextArr[nextTail] = val;

    setCurrentOp({
      operationName: `Circular Enqueue (${val})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Calculate wrap index',
          whatHappened: `Next index = (tail + 1) % size = (${circQ.tail} + 1) % 6 = ${nextTail}.`,
          highlightIndices: [nextTail],
          arrayState: [...circQ.arr]
        },
        {
          stepNumber: 2,
          title: 'Step 2: Place & update TAIL',
          whatHappened: `Placed "${val}" at index ${nextTail} and moved TAIL pointer to ${nextTail}.`,
          highlightIndices: [nextTail],
          arrayState: nextArr
        }
      ]
    });
  };

  // 3. Priority Queue Operations
  const handlePriorityEnqueue = () => {
    const val = valInput.trim().toUpperCase() || 'X';
    const prio = parseInt(priorityInput);
    if (isNaN(prio)) return;

    if (priorityQ.length >= 5) {
      alert('Priority Queue Full!');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const newItem: PriorityItem = { value: val, priority: prio };
    const tempQ = [...priorityQ];
    
    // Find index to insert
    let insertIdx = 0;
    while (insertIdx < tempQ.length && tempQ[insertIdx].priority <= prio) {
      insertIdx++;
    }

    const finalQ = [...priorityQ];
    finalQ.splice(insertIdx, 0, newItem);

    setCurrentOp({
      operationName: `Priority Enqueue (${val}, prio: ${prio})`,
      timeComplexity: 'O(n) for array | O(log n) for heap',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Find sorted position',
          whatHappened: `Comparing priority ${prio} to place element. Target position is index ${insertIdx}.`,
          highlightIndices: [insertIdx],
          arrayState: [...priorityQ].map(x => `${x.value} (${x.priority})`) as any
        },
        {
          stepNumber: 2,
          title: 'Step 2: Insert element',
          whatHappened: `Inserted "${val}" with priority ${prio} at index ${insertIdx}.`,
          highlightIndices: [insertIdx],
          arrayState: finalQ.map(x => `${x.value} (${x.priority})`) as any
        }
      ]
    });
  };

  // 4. Deque / Restricted Deque Operations
  const handleDequeEnqueue = (side: 'front' | 'rear') => {
    if (dequeQ.length >= 6) {
      alert('Deque Full!');
      return;
    }
    const val = valInput.trim().toUpperCase() || 'X';
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const nextQ = side === 'front' ? [val, ...dequeQ] : [...dequeQ, val];
    
    setCurrentOp({
      operationName: `Enqueue ${side} (${val})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: `Step 1: Prep insertion at ${side}`,
          whatHappened: `Adding element to the ${side} of the double-ended queue.`,
          highlightIndices: [side === 'front' ? 0 : dequeQ.length],
          arrayState: [...dequeQ]
        },
        {
          stepNumber: 2,
          title: `Step 2: Completed ${side} Enqueue`,
          whatHappened: `Successfully added "${val}" to the ${side} end.`,
          highlightIndices: [side === 'front' ? 0 : nextQ.length - 1],
          arrayState: nextQ
        }
      ]
    });
  };

  const handleDequeDequeue = (side: 'front' | 'rear') => {
    if (dequeQ.length === 0) return;
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const served = side === 'front' ? dequeQ[0] : dequeQ[dequeQ.length - 1];
    const nextQ = side === 'front' ? dequeQ.slice(1) : dequeQ.slice(0, -1);

    setCurrentOp({
      operationName: `Dequeue ${side} (${served})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: `Step 1: Identify ${side} item`,
          whatHappened: `Selecting element "${served}" at the ${side} end of the queue.`,
          highlightIndices: [side === 'front' ? 0 : dequeQ.length - 1],
          arrayState: [...dequeQ]
        },
        {
          stepNumber: 2,
          title: `Step 2: Complete ${side} Dequeue`,
          whatHappened: `Removed "${served}" from the Deque.`,
          arrayState: nextQ,
          tempValue: served,
          tempPosition: 'leaving'
        }
      ]
    });
  };

  // Sync state on finish
  const currentStep = currentOp?.steps[currentStepIndex];

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      const finalState = currentStep?.arrayState;
      if (!finalState) return;

      if (subType === 'Linear') {
        setLinearQ(finalState);
      } else if (subType === 'Circular') {
        const nextTail = finalState.findIndex((v, i) => v !== null && (finalState[(i + 1) % finalState.length] === null));
        setCircQ({
          arr: finalState,
          head: circQ.head,
          tail: nextTail === -1 ? circQ.tail : nextTail
        });
      } else if (subType === 'Priority') {
        // parse back strings "Val (Prio)" into objects
        const parsed = finalState.map(str => {
          const m = str.match(/(.+) \((\d+)\)/);
          return m ? { value: m[1], priority: parseInt(m[2]) } : { value: str, priority: 5 };
        });
        setPriorityQ(parsed);
      } else if (['Deque', 'Input Restricted', 'Output Restricted'].includes(subType)) {
        setDequeQ(finalState);
      }
    }
  }, [currentStepIndex, currentOp]);

  // Renderers
  const renderLinear = () => {
    const displayArr = currentStep?.arrayState || linearQ;
    return (
      <div className="flex items-center gap-4 flex-wrap p-5 bg-[#131A2E]/20 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl min-h-[140px]">
        {displayArr.map((person, idx) => {
          const isFront = idx === 0;
          const isRear = idx === displayArr.length - 1;
          const isHighlighted = currentStep?.highlightIndices?.includes(idx);

          return (
            <div key={idx} className="flex flex-col items-center gap-1.5 relative shrink-0 transition-all">
              <div className="h-6 flex items-center justify-center">
                {isFront && <span className="text-[8px] bg-amber-500 text-black px-1 rounded font-bold">FRONT</span>}
                {isRear && <span className="text-[8px] bg-[#4F8CFF] text-white px-1 rounded font-bold ml-1">REAR</span>}
              </div>
              <div className={`w-14 h-16 border rounded-xl flex flex-col items-center justify-center gap-1 font-bold transition-all ${
                isHighlighted 
                  ? 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-105' 
                  : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
              }`}>
                <User className="w-4 h-4 opacity-50" />
                <span className="text-xs">{person}</span>
              </div>
              <span className="text-[9px] text-slate-400 font-mono">idx:{idx}</span>
            </div>
          );
        })}
        {displayArr.length === 0 && <span className="text-xs text-slate-400 italic">Queue Empty</span>}
      </div>
    );
  };

  const renderCircular = () => {
    const displayArr = currentStep?.arrayState || circQ.arr;
    const len = displayArr.length;
    const r = 80;

    return (
      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg className="absolute w-full h-full" viewBox="0 0 240 240">
          {displayArr.map((val, idx) => {
            const angle = (idx * 2 * Math.PI) / len - Math.PI / 2;
            const cx = 120 + r * Math.cos(angle);
            const cy = 120 + r * Math.sin(angle);
            
            const isHead = idx === circQ.head;
            const isTail = idx === circQ.tail;
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);

            let color = "#2A365C";
            if (isHighlighted) color = "#4F8CFF";
            else if (isHead) color = "#00D084";
            else if (isTail) color = "#f59e0b";

            return (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="18" fill={color} stroke="#1F2947" strokeWidth="2" />
                <text x={cx} y={cy + 4} textAnchor="middle" fill="#white" fontSize="10" fontWeight="bold">
                  {val === null ? '∅' : val}
                </text>
                {isHead && <text x={cx} y={cy - 22} textAnchor="middle" fill="#00D084" fontSize="8" fontWeight="bold">HEAD</text>}
                {isTail && <text x={cx} y={cy + 26} textAnchor="middle" fill="#f59e0b" fontSize="8" fontWeight="bold">TAIL</text>}
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  const renderPriority = () => {
    const displayArr = currentStep?.arrayState || priorityQ.map(x => `${x.value} (${x.priority})`);
    return (
      <div className="flex items-center gap-3.5 p-5 bg-[#131A2E]/20 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl min-h-[140px]">
        {displayArr.map((itemStr, idx) => {
          const isHighlighted = currentStep?.highlightIndices?.includes(idx);
          return (
            <div key={idx} className={`w-16 h-20 border rounded-xl flex flex-col items-center justify-center gap-1.5 font-bold transition-all ${
              isHighlighted 
                ? 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-105' 
                : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
            }`}>
              <User className="w-5 h-5 opacity-40" />
              <span className="text-xs">{itemStr}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderDequeLayout = () => {
    const displayArr = currentStep?.arrayState || dequeQ;
    return (
      <div className="flex items-center gap-3.5 p-5 bg-[#131A2E]/20 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl min-h-[140px] w-full max-w-lg justify-center">
        {displayArr.map((val, idx) => {
          const isFront = idx === 0;
          const isRear = idx === displayArr.length - 1;
          const isHighlighted = currentStep?.highlightIndices?.includes(idx);

          return (
            <div key={idx} className="flex flex-col items-center gap-1 shrink-0">
              <div className="h-4 flex text-[8px] font-bold">
                {isFront && <span className="text-amber-500">FRONT</span>}
                {isRear && <span className="text-[#4F8CFF]">REAR</span>}
              </div>
              <div className={`w-14 h-14 border rounded-xl flex items-center justify-center font-bold text-sm ${
                isHighlighted 
                  ? 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF]' 
                  : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
              }`}>
                {val}
              </div>
              <span className="text-[8px] text-slate-400 font-mono">#{idx}</span>
            </div>
          );
        })}
        {displayArr.length === 0 && <span className="text-xs text-slate-400 italic">Deque Empty</span>}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Selector */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['Linear', 'Circular', 'Priority', 'Deque', 'Input Restricted', 'Output Restricted'] as QueueSubType[]).map((t) => (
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
      <div className="flex flex-wrap items-center justify-center gap-4 mb-10 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-2xl">
        {subType === 'Linear' && (
          <div className="flex items-center gap-3">
            <input
              type="text"
              maxLength={2}
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              className="w-12 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handleLinearEnqueue} className="bg-[#4F8CFF] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer">
              <UserPlus className="w-3.5 h-3.5" /> Enqueue Rear
            </button>
            <button onClick={handleLinearDequeue} className="bg-amber-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer">
              <UserMinus className="w-3.5 h-3.5" /> Dequeue Front
            </button>
          </div>
        )}

        {subType === 'Circular' && (
          <div className="flex items-center gap-3">
            <input
              type="text"
              maxLength={2}
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              className="w-12 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handleCircularEnqueue} className="bg-[#4F8CFF] text-white px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Circular Enqueue
            </button>
          </div>
        )}

        {subType === 'Priority' && (
          <div className="flex items-center gap-3">
            <input
              type="text"
              maxLength={2}
              value={valInput}
              placeholder="Key"
              onChange={(e) => setValInput(e.target.value)}
              className="w-12 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <input
              type="number"
              placeholder="Prio"
              value={priorityInput}
              onChange={(e) => setPriorityInput(e.target.value)}
              className="w-14 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handlePriorityEnqueue} className="bg-[#4F8CFF] text-white px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Enqueue Sorted
            </button>
          </div>
        )}

        {(['Deque', 'Input Restricted', 'Output Restricted'].includes(subType)) && (
          <div className="flex flex-wrap gap-2.5 items-center justify-center">
            <input
              type="text"
              maxLength={2}
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              className="w-12 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none mr-2"
            />
            {/* Front ops */}
            {subType !== 'Input Restricted' && (
              <button onClick={() => handleDequeEnqueue('front')} className="bg-[#00D084] text-[#0B1020] px-3 py-1.5 rounded text-xs font-bold cursor-pointer">
                + Enqueue Front
              </button>
            )}
            <button onClick={() => handleDequeDequeue('front')} className="bg-amber-500 text-white px-3 py-1.5 rounded text-xs font-bold cursor-pointer">
              - Dequeue Front
            </button>

            {/* Rear ops */}
            <button onClick={() => handleDequeEnqueue('rear')} className="bg-[#4F8CFF] text-white px-3 py-1.5 rounded text-xs font-bold cursor-pointer">
              + Enqueue Rear
            </button>
            {subType !== 'Output Restricted' && (
              <button onClick={() => handleDequeDequeue('rear')} className="bg-rose-500 text-white px-3 py-1.5 rounded text-xs font-bold cursor-pointer">
                - Dequeue Rear
              </button>
            )}
          </div>
        )}
      </div>

      {/* Visual Canvas */}
      <div className="flex-1 w-full flex items-center justify-center p-4">
        {subType === 'Linear' && renderLinear()}
        {subType === 'Circular' && renderCircular()}
        {subType === 'Priority' && renderPriority()}
        {['Deque', 'Input Restricted', 'Output Restricted'].includes(subType) && renderDequeLayout()}
      </div>
    </div>
  );
};
