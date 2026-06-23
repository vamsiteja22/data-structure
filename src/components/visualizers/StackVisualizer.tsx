import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { ArrowDown, ArrowUp, CheckCircle, HelpCircle } from 'lucide-react';

interface StackVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type StackSubType = 'Simple' | 'Dynamic' | 'Linked List' | 'Multiple' | 'Expression';

export const StackVisualizer: React.FC<StackVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [subType, setSubType] = useState<StackSubType>('Simple');

  // Stacks data states
  const [simpleStack, setSimpleStack] = useState<number[]>([10, 20, 30]);
  const [dynStack, setDynStack] = useState<{ elements: number[]; capacity: number }>({
    elements: [10, 20],
    capacity: 3
  });
  const [llStack, setLLStack] = useState<number[]>([40, 30, 20]); // Top is index 0
  const [multiStack, setMultiStack] = useState<{ arr: (number | null)[]; top1: number; top2: number }>({
    arr: [10, 20, null, null, null, null, 90, 80],
    top1: 1, // index of stack 1 top
    top2: 6  // index of stack 2 top
  });

  const [pushVal, setPushVal] = useState<string>('50');

  useEffect(() => {
    setCurrentOp(null);
  }, [subType]);

  // 1. Simple Stack Operations
  const handleSimplePush = () => {
    const val = parseInt(pushVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    if (simpleStack.length >= 5) {
      // Stack overflow simulation!
      setCurrentOp({
        operationName: `Push ${val} (OVERFLOW)`,
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        steps: [
          {
            stepNumber: 1,
            title: 'Overflow Error',
            whatHappened: `Attempted to Push ${val} onto a full stack (Max size 5). Triggered Stack Overflow!`,
            arrayState: [...simpleStack],
            tempValue: val,
            tempPosition: 'overflow'
          }
        ]
      });
      return;
    }

    setCurrentOp({
      operationName: `Push ${val}`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Create new item',
          whatHappened: `Allocated element ${val} in memory. Ready to push.`,
          arrayState: [...simpleStack],
          tempValue: val,
          tempPosition: 'holding'
        },
        {
          stepNumber: 2,
          title: 'Step 2: Place on top',
          whatHappened: `Pushed ${val} onto the stack top (index ${simpleStack.length}). TOP pointer advances.`,
          highlightIndices: [simpleStack.length],
          arrayState: [...simpleStack, val]
        }
      ]
    });
  };

  const handleSimplePop = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    if (simpleStack.length === 0) {
      // Underflow
      setCurrentOp({
        operationName: 'Pop (UNDERFLOW)',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        steps: [
          {
            stepNumber: 1,
            title: 'Underflow Error',
            whatHappened: 'Attempted to Pop from an empty stack. Triggered Stack Underflow!',
            arrayState: []
          }
        ]
      });
      return;
    }

    const popped = simpleStack[simpleStack.length - 1];
    const nextStack = simpleStack.slice(0, -1);

    setCurrentOp({
      operationName: `Pop (${popped})`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Identify Top',
          whatHappened: `Identified top element ${popped} to pop.`,
          highlightIndices: [simpleStack.length - 1],
          arrayState: [...simpleStack]
        },
        {
          stepNumber: 2,
          title: 'Step 2: Remove & decrement TOP',
          whatHappened: `Popped ${popped} off the stack. TOP pointer decrements.`,
          arrayState: nextStack,
          tempValue: popped,
          tempPosition: 'popped'
        }
      ]
    });
  };

  // 2. Dynamic Stack Operations
  const handleDynPush = () => {
    const val = parseInt(pushVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    const size = dynStack.elements.length;
    const cap = dynStack.capacity;

    if (size < cap) {
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Push under capacity',
        whatHappened: `Size (${size}) < Capacity (${cap}). We have space in the current array block.`,
        arrayState: [...dynStack.elements],
        tempValue: val
      });
      steps.push({
        stepNumber: 2,
        title: 'Step 2: Direct push',
        whatHappened: `Placed ${val} directly onto slot ${size} and updated top pointer.`,
        highlightIndices: [size],
        arrayState: [...dynStack.elements, val]
      });
    } else {
      const doubleCap = cap * 2;
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Capacity Limit Reached',
        whatHappened: `Stack is full (Size ${size} == Capacity ${cap}). We must allocate a new array of double size (${doubleCap}).`,
        arrayState: [...dynStack.elements],
        tempValue: val
      });
      steps.push({
        stepNumber: 2,
        title: 'Step 2: Copy & Push',
        whatHappened: `Allocated double capacity, copied old values, and pushed ${val}.`,
        highlightIndices: [size],
        arrayState: [...dynStack.elements, val]
      });
    }

    setCurrentOp({
      operationName: `Dynamic Push ${val}`,
      timeComplexity: size >= cap ? 'O(n) amortized' : 'O(1)',
      spaceComplexity: 'O(n)',
      steps
    });
  };

  // 3. Double / Multiple Stack Operations
  const handleMultiPush = (stackNum: 1 | 2) => {
    const val = parseInt(pushVal);
    if (isNaN(val)) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const { arr, top1, top2 } = multiStack;
    if (top1 + 1 === top2) {
      // Shared space full!
      alert('Double Stack Overflow! Both stacks have collided in memory.');
      return;
    }

    const nextArr = [...arr];
    let nextTop1 = top1;
    let nextTop2 = top2;

    if (stackNum === 1) {
      nextTop1 = top1 + 1;
      nextArr[nextTop1] = val;
    } else {
      nextTop2 = top2 - 1;
      nextArr[nextTop2] = val;
    }

    setCurrentOp({
      operationName: `Stack ${stackNum} Push ${val}`,
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: `Step 1: Identify slot for Stack ${stackNum}`,
          whatHappened: stackNum === 1 
            ? `Stack 1 grows right. Next top index is top1 + 1 = ${nextTop1}.`
            : `Stack 2 grows left. Next top index is top2 - 1 = ${nextTop2}.`,
          highlightIndices: [stackNum === 1 ? nextTop1 : nextTop2],
          arrayState: [...arr]
        },
        {
          stepNumber: 2,
          title: 'Step 2: Complete Push',
          whatHappened: `Placed ${val} at index ${stackNum === 1 ? nextTop1 : nextTop2}. Pointers updated.`,
          highlightIndices: [stackNum === 1 ? nextTop1 : nextTop2],
          arrayState: nextArr
        }
      ]
    });
  };

  // 4. Expression Postfix Evaluation
  const handleExpressionEval = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    // Evaluate "4 5 + 3 *"
    // Steps:
    // 1. Scan '4' -> push to stack [4]
    // 2. Scan '5' -> push to stack [4, 5]
    // 3. Scan '+' -> pop 5, pop 4. add them = 9. push 9 [9]
    // 4. Scan '3' -> push to stack [9, 3]
    // 5. Scan '*' -> pop 3, pop 9. multiply = 27. push 27 [27]

    setCurrentOp({
      operationName: 'Postfix Eval: 4 5 + 3 *',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      steps: [
        {
          stepNumber: 1,
          title: 'Scan "4"',
          whatHappened: 'Scanned operand "4". Push it onto the stack.',
          arrayState: [4]
        },
        {
          stepNumber: 2,
          title: 'Scan "5"',
          whatHappened: 'Scanned operand "5". Push it onto the stack.',
          arrayState: [4, 5]
        },
        {
          stepNumber: 3,
          title: 'Scan "+"',
          whatHappened: 'Scanned operator "+". Pop 5 and 4. Sum = 9. Push 9 back.',
          arrayState: [9],
          tempValue: '+',
          tempPosition: 'eval'
        },
        {
          stepNumber: 4,
          title: 'Scan "3"',
          whatHappened: 'Scanned operand "3". Push it onto the stack.',
          arrayState: [9, 3]
        },
        {
          stepNumber: 5,
          title: 'Scan "*"',
          whatHappened: 'Scanned operator "*". Pop 3 and 9. Multiply = 27. Push 27.',
          arrayState: [27],
          tempValue: '*',
          tempPosition: 'eval'
        },
        {
          stepNumber: 6,
          title: 'Evaluation Complete',
          whatHappened: 'Finished parsing expression. The final result is 27.',
          arrayState: [27]
        }
      ]
    });
  };

  // Apply final states
  const currentStep = currentOp?.steps[currentStepIndex];

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      const finalState = currentStep?.arrayState;
      if (!finalState) return;

      if (subType === 'Simple') {
        setSimpleStack(finalState);
      } else if (subType === 'Dynamic') {
        const isResized = finalState.length > dynStack.capacity;
        setDynStack({
          elements: finalState,
          capacity: isResized ? dynStack.capacity * 2 : dynStack.capacity
        });
      } else if (subType === 'Multiple') {
        let t1 = multiStack.top1;
        let t2 = multiStack.top2;
        // recalculate top indices
        const leftArr = finalState.slice(0, 4);
        const rightArr = finalState.slice(4);
        
        let newT1 = -1;
        for (let i = 0; i < 4; i++) {
          if (leftArr[i] !== null) newT1 = i;
        }
        let newT2 = 8;
        for (let i = 7; i >= 4; i--) {
          if (finalState[i] !== null) newT2 = i;
        }
        setMultiStack({
          arr: finalState,
          top1: newT1,
          top2: newT2
        });
      }
    }
  }, [currentStepIndex, currentOp]);

  // Renderers
  const renderSimple = () => {
    const displayArr = currentStep?.arrayState || simpleStack;
    const isOverflow = currentStep?.tempPosition === 'overflow';

    return (
      <div className="flex flex-col items-center">
        {/* Floating action banner */}
        <div className="h-14 mb-4 flex items-center justify-center">
          {currentStep?.tempValue && (
            <div className={`px-4 py-1.5 rounded-lg font-bold text-xs animate-bounce border ${
              isOverflow 
                ? 'bg-red-500/10 border-red-500 text-red-400' 
                : 'bg-[#4F8CFF]/15 border-[#4F8CFF] text-[#4F8CFF]'
            }`}>
              {isOverflow ? `Overflow! Cannot push ${currentStep.tempValue}` : `Pushed: ${currentStep.tempValue}`}
            </div>
          )}
        </div>

        {/* Stack frame */}
        <div className="w-48 border-b-4 border-x-4 border-slate-300 dark:border-[#2A365C] bg-[#131A2E]/20 rounded-b-2xl p-3 min-h-[200px] flex flex-col justify-end">
          {displayArr.length === 0 && (
            <div className="text-center italic text-xs text-slate-400 my-8">Stack is Empty</div>
          )}
          {[...displayArr].reverse().map((val, idx) => {
            const actualIdx = displayArr.length - 1 - idx;
            const isTop = idx === 0;
            const isHighlighted = currentStep?.highlightIndices?.includes(actualIdx);

            return (
              <div key={actualIdx} className={`w-full h-11 border rounded-xl flex items-center justify-between px-4 my-1 font-bold text-sm transition-all ${
                isHighlighted 
                  ? 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] scale-102' 
                  : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
              }`}>
                <span className="text-[10px] text-slate-400 font-mono">#{actualIdx}</span>
                <span>{val}</span>
                {isTop ? (
                  <span className="text-[9px] bg-[#00D084] text-[#0B1020] px-1 rounded font-black">TOP</span>
                ) : (
                  <span className="w-5" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDynamic = () => {
    const displayArr = currentStep?.arrayState || dynStack.elements;
    const isAllocating = currentStep?.tempPosition === 'allocating';
    const capToShow = isAllocating ? dynStack.capacity * 2 : dynStack.capacity;

    return (
      <div className="flex flex-col items-center">
        <div className="flex gap-3 mb-3 text-[10px] font-bold text-slate-400">
          <span>Capacity: {capToShow}</span>
          <span>Size: {displayArr.length}</span>
        </div>
        <div className="w-48 border-b-4 border-x-4 border-slate-300 dark:border-[#2A365C] bg-[#131A2E]/20 rounded-b-2xl p-3 min-h-[220px] flex flex-col justify-end">
          {Array.from({ length: capToShow }).reverse().map((_, revIdx) => {
            const idx = capToShow - 1 - revIdx;
            const val = displayArr[idx];
            const hasElement = val !== undefined;
            const isTop = idx === displayArr.length - 1 && hasElement;

            return (
              <div key={idx} className={`w-full h-10 border rounded-lg flex items-center justify-between px-3 my-0.5 font-bold text-xs transition-all ${
                hasElement 
                  ? 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white' 
                  : 'border-dashed border-slate-200 dark:border-[#2A365C]/40 opacity-40 text-slate-400'
              }`}>
                <span className="font-mono text-[9px]">#{idx}</span>
                <span>{hasElement ? val : '∅'}</span>
                {isTop ? (
                  <span className="text-[8px] bg-[#00D084] text-[#0B1020] px-1 rounded font-black">TOP</span>
                ) : <span className="w-4" />}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderLinkedList = () => {
    return (
      <div className="flex flex-col items-center gap-3">
        <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Top pointer always points to list head</span>
        <div className="flex items-center gap-3 overflow-x-auto p-4 bg-[#131A2E]/20 rounded-xl border border-slate-200 dark:border-[#1F2947] max-w-xl">
          <div className="bg-[#00D084] text-[#0B1020] text-xs px-2.5 py-1.5 rounded-lg font-bold shadow shrink-0">
            TOP Pointer
          </div>
          <span className="text-slate-400 font-bold shrink-0">→</span>
          {llStack.map((val, idx) => (
            <div key={idx} className="flex items-center gap-2 shrink-0">
              <div className="w-14 h-14 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] rounded-xl flex flex-col items-center justify-center font-bold text-xs text-slate-800 dark:text-white">
                <span className="text-[9px] opacity-40">node</span>
                <span>{val}</span>
              </div>
              {idx < llStack.length - 1 && (
                <span className="text-slate-400 font-bold shrink-0">→</span>
              )}
            </div>
          ))}
          {llStack.length === 0 && <span className="text-xs text-slate-400 italic">Stack empty</span>}
        </div>
      </div>
    );
  };

  const renderMultiple = () => {
    const displayArr = currentStep?.arrayState || multiStack.arr;
    const t1 = multiStack.top1;
    const t2 = multiStack.top2;

    return (
      <div className="flex flex-col items-center gap-6 w-full max-w-md">
        <div className="flex justify-between w-full text-xs px-4">
          <span className="text-[#00D084] font-bold">Stack 1 (Grows Right →)</span>
          <span className="text-rose-500 font-bold">(← Grows Left) Stack 2</span>
        </div>
        <div className="flex gap-2 p-4 bg-white dark:bg-[#131A2E]/40 border border-slate-200 dark:border-[#1F2947] rounded-xl w-full">
          {displayArr.map((val, idx) => {
            const isT1 = idx === t1;
            const isT2 = idx === t2;
            const hasVal = val !== null;

            let cardStyle = "border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white";
            if (isT1) cardStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";
            else if (isT2) cardStyle = "bg-rose-500/20 border-rose-500 text-rose-300";
            else if (!hasVal) cardStyle = "border-dashed border-slate-200 dark:border-[#2A365C]/40 opacity-40";

            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-mono opacity-60">{idx}</span>
                <div className={`h-11 w-full rounded-lg border flex items-center justify-center font-bold text-xs ${cardStyle}`}>
                  {hasVal ? val : ''}
                </div>
                <div className="h-4">
                  {isT1 && <span className="text-[8px] text-[#00D084] font-bold">T1</span>}
                  {isT2 && <span className="text-[8px] text-rose-500 font-bold">T2</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderExpression = () => {
    const displayArr = currentStep?.arrayState || [];
    return (
      <div className="flex flex-col items-center gap-6">
        <div className="bg-[#131A2E] p-3.5 rounded-xl border border-[#1F2947] font-mono text-sm text-center">
          Expression: <span className="text-amber-400 font-bold">4 5 + 3 *</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-slate-400 uppercase font-black mb-2">Evaluator Stack</span>
          <div className="w-40 border-b-4 border-x-4 border-slate-300 dark:border-[#2A365C] p-3 rounded-b-xl min-h-[140px] flex flex-col justify-end bg-black/10">
            {displayArr.map((v, i) => (
              <div key={i} className="h-9 border border-slate-200 dark:border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-sm my-0.5">
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Subtypes bar */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['Simple', 'Dynamic', 'Linked List', 'Multiple', 'Expression'] as StackSubType[]).map((t) => (
          <button
            key={t}
            onClick={() => setSubType(t)}
            className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-all border ${
              subType === t
                ? 'bg-[#4F8CFF] text-white border-[#4F8CFF]'
                : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] opacity-80 dark:text-white'
            }`}
          >
            {t} Stack
          </button>
        ))}
      </div>

      {/* Control panel */}
      <div className="flex flex-wrap items-center justify-center gap-5 mb-10 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-xl">
        {subType === 'Simple' && (
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={pushVal}
              onChange={(e) => setPushVal(e.target.value)}
              className="w-14 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handleSimplePush} className="bg-[#4F8CFF] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer">
              <ArrowDown className="w-4 h-4" /> Push
            </button>
            <button onClick={handleSimplePop} className="bg-rose-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer">
              <ArrowUp className="w-4 h-4" /> Pop Top
            </button>
          </div>
        )}

        {subType === 'Dynamic' && (
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={pushVal}
              onChange={(e) => setPushVal(e.target.value)}
              className="w-14 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handleDynPush} className="bg-[#4F8CFF] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Push (Resize Able)
            </button>
          </div>
        )}

        {subType === 'Multiple' && (
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={pushVal}
              onChange={(e) => setPushVal(e.target.value)}
              className="w-14 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={() => handleMultiPush(1)} className="bg-[#00D084] text-[#0B1020] px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Push Stack 1
            </button>
            <button onClick={() => handleMultiPush(2)} className="bg-rose-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Push Stack 2
            </button>
          </div>
        )}

        {subType === 'Expression' && (
          <button onClick={handleExpressionEval} className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer">
            Run Evaluation Step-by-Step
          </button>
        )}

        {subType === 'Linked List' && (
          <p className="text-xs text-slate-400 italic">
            Visual implementation of a Pointer-based Stack structure.
          </p>
        )}
      </div>

      {/* Visual Canvas */}
      <div className="flex-1 w-full flex items-center justify-center p-4">
        {subType === 'Simple' && renderSimple()}
        {subType === 'Dynamic' && renderDynamic()}
        {subType === 'Linked List' && renderLinkedList()}
        {subType === 'Multiple' && renderMultiple()}
        {subType === 'Expression' && renderExpression()}
      </div>
    </div>
  );
};
