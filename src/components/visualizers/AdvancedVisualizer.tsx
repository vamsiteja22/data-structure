import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, Search, HelpCircle } from 'lucide-react';

interface AdvancedVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type AdvSubType = 'Trie' | 'Union Find' | 'Bloom Filter' | 'Skip List' | 'Segment Tree';

export const AdvancedVisualizer: React.FC<AdvancedVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [subType, setSubType] = useState<AdvSubType>('Trie');

  // Trie: standard tree path representing inserted words (e.g. C-A-T and C-A-R)
  const [trieWords, setTrieWords] = useState<string[]>(['CAT', 'CAR']);
  const [wordInput, setWordInput] = useState<string>('DOG');

  // DSU states: parents mapping for {0, 1, 2, 3, 4}
  const [dsuParents, setDsuParents] = useState<number[]>([0, 1, 2, 3, 4]);

  // Bloom Filter states: bit vector of size 8
  const [bloomBits, setBloomBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);

  // Segment Tree states: base array [1, 3, 5, 7] and segment tree nodes
  const [baseArr, setBaseArr] = useState<number[]>([1, 3, 5, 7]);
  const [segTree, setSegTree] = useState<number[]>([16, 4, 12, 1, 3, 5, 7]); // standard sum indices

  useEffect(() => {
    setCurrentOp(null);
  }, [subType]);

  // Trie insert
  const handleTrieInsert = () => {
    const val = wordInput.trim().toUpperCase();
    if (!val) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const nextWords = [...trieWords, val];

    setCurrentOp({
      operationName: `Trie Insert "${val}"`,
      timeComplexity: 'O(k) where k is word length',
      spaceComplexity: 'O(k * ∑)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Check root pointers',
          whatHappened: `Traversing Trie for word "${val}". Start at the ROOT node, checking if branch for '${val[0]}' exists.`,
          visitedNodes: ['root'],
          arrayState: nextWords
        },
        {
          stepNumber: 2,
          title: `Step 2: Insert character nodes`,
          whatHappened: `Successfully linked letters: ${val.split('').join(' → ')}. Marked the final letter node as word end.`,
          visitedNodes: ['root', ...val.split('')],
          arrayState: nextWords
        }
      ]
    });
  };

  // DSU Union
  const handleDSUUnion = (u: number, v: number) => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const nextParents = [...dsuParents];
    nextParents[v] = u; // point v's tree root to u

    setCurrentOp({
      operationName: `Union(${u}, ${v})`,
      timeComplexity: 'O(α(n)) amortized',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: `Step 1: Find root parents`,
          whatHappened: `Find root of ${u} (Root: ${dsuParents[u]}) and root of ${v} (Root: ${dsuParents[v]}).`,
          highlightIndices: [u, v],
          arrayState: [...dsuParents]
        },
        {
          stepNumber: 2,
          title: `Step 2: Merge subsets`,
          whatHappened: `Point root of ${v} to parent ${u}. Set of ${v} is now nested under set of ${u}.`,
          highlightIndices: [u, v],
          arrayState: nextParents
        }
      ]
    });
  };

  // Bloom Filter insert
  const handleBloomInsert = () => {
    const word = wordInput.trim().toUpperCase();
    if (!word) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    // simple mock hashes: sum of char codes % 8, and length of string % 8
    const sum = word.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const hash1 = sum % 8;
    const hash2 = word.length % 8;
    const hash3 = (sum * 3) % 8;

    const nextBits = [...bloomBits];
    nextBits[hash1] = 1;
    nextBits[hash2] = 1;
    nextBits[hash3] = 1;

    setCurrentOp({
      operationName: `Bloom Insert "${word}"`,
      timeComplexity: 'O(k) where k is hash count',
      spaceComplexity: 'O(m) bits',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Calculate hash indices',
          whatHappened: `Computed hashes for "${word}": hash1 = ${hash1}, hash2 = ${hash2}, hash3 = ${hash3}.`,
          highlightIndices: [hash1, hash2, hash3],
          arrayState: [...bloomBits]
        },
        {
          stepNumber: 2,
          title: 'Step 2: Set bit filters',
          whatHappened: `Toggle bits at indices [${hash1}, ${hash2}, ${hash3}] to 1.`,
          highlightIndices: [hash1, hash2, hash3],
          arrayState: nextBits
        }
      ]
    });
  };

  const handleBloomSearch = () => {
    const word = wordInput.trim().toUpperCase();
    if (!word) return;

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const sum = word.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const hash1 = sum % 8;
    const hash2 = word.length % 8;
    const hash3 = (sum * 3) % 8;

    const isH1 = bloomBits[hash1] === 1;
    const isH2 = bloomBits[hash2] === 1;
    const isH3 = bloomBits[hash3] === 1;
    const matchesAll = isH1 && isH2 && isH3;

    setCurrentOp({
      operationName: `Bloom Search "${word}"`,
      timeComplexity: 'O(k)',
      spaceComplexity: 'O(1)',
      steps: [
        {
          stepNumber: 1,
          title: 'Step 1: Check bit values',
          whatHappened: `Checking hashes for "${word}": h1(${hash1})=${bloomBits[hash1]}, h2(${hash2})=${bloomBits[hash2]}, h3(${hash3})=${bloomBits[hash3]}.`,
          highlightIndices: [hash1, hash2, hash3],
          arrayState: [...bloomBits]
        },
        {
          stepNumber: 2,
          title: matchesAll ? 'Probable Match' : 'Definitely Not In Set',
          whatHappened: matchesAll 
            ? `All hash bits are 1. The word "${word}" might be present (with possible false positives).`
            : `Some bits are 0. The word "${word}" is definitely not in the set (0% false negatives).`,
          highlightIndices: [hash1, hash2, hash3],
          arrayState: [...bloomBits]
        }
      ]
    });
  };

  // Sync state on finish
  const currentStep = currentOp?.steps[currentStepIndex];

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState) {
        if (subType === 'Trie' && currentOp.operationName.startsWith('Trie Insert')) {
          setTrieWords(currentStep.arrayState);
        } else if (subType === 'Union Find') {
          setDsuParents(currentStep.arrayState);
        } else if (subType === 'Bloom Filter' && currentOp.operationName.startsWith('Bloom Insert')) {
          setBloomBits(currentStep.arrayState);
        }
      }
    }
  }, [currentStepIndex, currentOp]);

  // Layout renders
  const renderTrie = () => {
    return (
      <div className="flex flex-col items-center gap-4">
        {/* Words list */}
        <div className="flex gap-2.5 text-xs mb-2">
          <span className="font-bold text-slate-400">Words inside:</span>
          {trieWords.map((w, i) => (
            <span key={i} className="bg-[#4F8CFF]/10 text-[#4F8CFF] px-2.5 py-0.5 rounded border border-[#4F8CFF]/20 font-bold">{w}</span>
          ))}
        </div>

        {/* Tree simulation representation */}
        <div className="flex flex-col items-center gap-6 w-full max-w-sm py-5 border border-slate-200 dark:border-[#2A365C] rounded-2xl bg-[#131A2E]/25">
          <div className="w-10 h-10 rounded-full bg-[#131A2E] border border-slate-400 flex items-center justify-center font-bold text-xs text-white">
            ROOT
          </div>
          <div className="flex gap-10">
            {/* Left subtree C -> A -> T/R */}
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#00D084]/20 border-2 border-[#00D084] flex items-center justify-center font-bold text-xs text-[#00D084]">C</div>
              <div className="w-10 h-10 rounded-full bg-[#00D084]/20 border-2 border-[#00D084] flex items-center justify-center font-bold text-xs text-[#00D084]">A</div>
              <div className="flex gap-6">
                <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-slate-700 flex flex-col items-center justify-center font-bold text-xs text-white">
                  <span>T</span>
                  <span className="text-[6px] text-[#00D084] font-black">END</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-slate-700 flex flex-col items-center justify-center font-bold text-xs text-white">
                  <span>R</span>
                  <span className="text-[6px] text-[#00D084] font-black">END</span>
                </div>
              </div>
            </div>

            {/* Optional second subtree if DOG is inserted */}
            {trieWords.includes('DOG') && (
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#4F8CFF]/20 border-2 border-[#4F8CFF] flex items-center justify-center font-bold text-xs text-[#4F8CFF]">D</div>
                <div className="w-10 h-10 rounded-full bg-[#4F8CFF]/20 border-2 border-[#4F8CFF] flex items-center justify-center font-bold text-xs text-[#4F8CFF]">O</div>
                <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-slate-700 flex flex-col items-center justify-center font-bold text-xs text-white">
                  <span>G</span>
                  <span className="text-[6px] text-[#00D084] font-black">END</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderUnionFind = () => {
    const displayArr = currentStep?.arrayState || dsuParents;
    return (
      <div className="flex flex-col items-center gap-6 w-full max-w-lg">
        {/* Set Array parent mapping */}
        <div className="flex gap-3 bg-white dark:bg-[#131A2E]/30 p-4 border border-slate-200 dark:border-[#1F2947] rounded-xl w-full justify-center">
          {displayArr.map((p, idx) => {
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-mono text-slate-400">Node {idx}</span>
                <div className={`w-full h-11 border rounded-lg flex items-center justify-center font-bold text-xs ${
                  isHighlighted 
                    ? 'bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF]' 
                    : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white'
                }`}>
                  parent: {p}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tree connection representations */}
        <div className="flex gap-8 py-4 px-6 border border-dashed border-slate-200 dark:border-[#2A365C] rounded-2xl">
          {displayArr.map((parent, idx) => {
            const isSelf = parent === idx;
            if (isSelf) {
              // represents root of a subset tree! Show children pointing to it
              const children = displayArr.map((p, i) => p === idx && i !== idx ? i : null).filter(c => c !== null);
              return (
                <div key={idx} className="flex flex-col items-center bg-[#131A2E]/10 p-3 rounded-lg border border-slate-200 dark:border-[#1F2947]">
                  <div className="w-10 h-10 rounded-full bg-[#00D084]/20 border border-[#00D084] flex items-center justify-center font-bold text-xs text-[#00D084]">
                    {idx}
                  </div>
                  {children.length > 0 && (
                    <div className="flex gap-3 mt-3 pt-2 border-t border-slate-200 dark:border-[#2A365C]">
                      {children.map(child => (
                        <div key={child} className="w-8 h-8 rounded-full bg-white dark:bg-[#131A2E] border border-slate-200 dark:border-[#2A365C] flex items-center justify-center font-bold text-[10px] dark:text-white">
                          {child}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    );
  };

  const renderBloom = () => {
    const displayBits = currentStep?.arrayState || bloomBits;
    return (
      <div className="flex flex-col items-center gap-6 w-full max-w-md">
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bit Vector representation (Size 8)</span>
        <div className="flex gap-2 bg-white dark:bg-[#131A2E]/40 border border-slate-200 dark:border-[#1F2947] p-4 rounded-xl w-full">
          {displayBits.map((bit, idx) => {
            const isHighlighted = currentStep?.highlightIndices?.includes(idx);
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-mono opacity-50">{idx}</span>
                <div className={`h-11 w-full rounded-lg border-2 flex items-center justify-center font-bold text-sm transition-all ${
                  bit === 1 
                    ? 'bg-[#00D084]/20 border-[#00D084] text-[#00D084]' 
                    : 'bg-white dark:bg-[#131A2E] border-slate-200 dark:border-[#2A365C] dark:text-white opacity-40'
                } ${isHighlighted ? 'ring-2 ring-[#4F8CFF] scale-102' : ''}`}>
                  {bit}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSkipList = () => {
    return (
      <div className="flex flex-col gap-4 p-5 bg-[#131A2E]/30 dark:bg-[#131A2E]/50 border border-slate-200 dark:border-[#1F2947] rounded-2xl w-full max-w-xl">
        {/* Layer 3 */}
        <div className="flex items-center gap-4">
          <span className="text-[9px] font-mono text-[#00D084] w-14">L3 Express</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">10</div>
          <span className="text-slate-400">────────────────────────→</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">50</div>
        </div>

        {/* Layer 2 */}
        <div className="flex items-center gap-4">
          <span className="text-[9px] font-mono text-[#4F8CFF] w-14">L2 Express</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">10</div>
          <span className="text-slate-400">──────────→</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">30</div>
          <span className="text-slate-400">──────────→</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">50</div>
        </div>

        {/* Layer 1 */}
        <div className="flex items-center gap-4">
          <span className="text-[9px] font-mono text-slate-400 w-14">L1 Base</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">10</div>
          <span className="text-slate-400">→</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">20</div>
          <span className="text-slate-400">→</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">30</div>
          <span className="text-slate-400">→</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">40</div>
          <span className="text-slate-400">→</span>
          <div className="w-10 h-10 border border-[#2A365C] bg-[#131A2E] text-white flex items-center justify-center rounded font-bold text-xs">50</div>
        </div>
      </div>
    );
  };

  const renderSegmentTree = () => {
    return (
      <div className="flex flex-col items-center gap-6 w-full max-w-lg">
        {/* Base Array */}
        <div className="flex items-center gap-2.5 bg-[#131A2E]/25 p-3 rounded-xl border border-slate-200 dark:border-[#1F2947] w-full justify-center">
          <span className="text-[10px] text-slate-400 font-bold mr-2 uppercase">Base Array:</span>
          {baseArr.map((v, i) => (
            <div key={i} className="w-10 h-10 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded-lg flex flex-col items-center justify-center font-bold text-xs">
              <span className="text-[7px] opacity-40">{i}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>

        {/* Tree view */}
        <div className="flex flex-col items-center gap-4 w-full py-4 px-6 border border-dashed border-slate-200 dark:border-[#2A365C] rounded-2xl">
          <span className="text-[10px] text-slate-400 font-bold uppercase">Interval Sum Node Values</span>
          <div className="flex justify-center w-full">
            <div className="w-20 h-11 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded flex flex-col items-center justify-center text-xs font-bold">
              <span className="text-[7px] opacity-40">sum[0-3]</span>
              <span>{segTree[0]}</span>
            </div>
          </div>
          <div className="flex justify-around w-4/5">
            <div className="w-20 h-11 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded flex flex-col items-center justify-center text-xs font-bold">
              <span className="text-[7px] opacity-40">sum[0-1]</span>
              <span>{segTree[1]}</span>
            </div>
            <div className="w-20 h-11 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded flex flex-col items-center justify-center text-xs font-bold">
              <span className="text-[7px] opacity-40">sum[2-3]</span>
              <span>{segTree[2]}</span>
            </div>
          </div>
          <div className="flex justify-between w-full px-2">
            <div className="w-12 h-10 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded flex flex-col items-center justify-center text-[10px] font-bold">
              <span className="text-[7px] opacity-40">sum[0]</span>
              <span>{segTree[3]}</span>
            </div>
            <div className="w-12 h-10 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded flex flex-col items-center justify-center text-[10px] font-bold">
              <span className="text-[7px] opacity-40">sum[1]</span>
              <span>{segTree[4]}</span>
            </div>
            <div className="w-12 h-10 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded flex flex-col items-center justify-center text-[10px] font-bold">
              <span className="text-[7px] opacity-40">sum[2]</span>
              <span>{segTree[5]}</span>
            </div>
            <div className="w-12 h-10 border border-slate-200 dark:border-[#2A365C] bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white rounded flex flex-col items-center justify-center text-[10px] font-bold">
              <span className="text-[7px] opacity-40">sum[3]</span>
              <span>{segTree[6]}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Selection bar */}
      <div className="flex flex-wrap gap-2.5 mb-8 justify-center">
        {(['Trie', 'Union Find', 'Bloom Filter', 'Skip List', 'Segment Tree'] as AdvSubType[]).map((t) => (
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
      <div className="flex flex-wrap items-center justify-center gap-4 mb-10 bg-white dark:bg-[#131A2E] p-4 rounded-xl border border-slate-200 dark:border-[#1F2947] shadow w-full max-w-xl">
        {subType === 'Trie' && (
          <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-[#0B1020] rounded-lg border border-slate-200 dark:border-[#1F2947]">
            <span className="text-[10px] text-slate-400 font-bold px-1.5">Word</span>
            <input
              type="text"
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value.toUpperCase())}
              className="w-16 bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white font-bold text-center text-xs py-1 rounded border border-slate-200 dark:border-[#2A365C] outline-none"
            />
            <button onClick={handleTrieInsert} className="bg-[#4F8CFF] text-white px-3 py-1 rounded text-xs font-bold cursor-pointer">
              Insert Word
            </button>
          </div>
        )}

        {subType === 'Union Find' && (
          <div className="flex items-center gap-3">
            <button onClick={() => handleDSUUnion(1, 2)} className="bg-[#00D084] text-[#0B1020] px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Union(1, 2)
            </button>
            <button onClick={() => handleDSUUnion(3, 4)} className="bg-[#4F8CFF] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Union(3, 4)
            </button>
            <button onClick={() => handleDSUUnion(1, 3)} className="bg-amber-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer">
              Union(1, 3)
            </button>
          </div>
        )}

        {subType === 'Bloom Filter' && (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value.toUpperCase())}
              className="w-16 bg-slate-50 dark:bg-[#0B1020] text-slate-800 dark:text-white font-bold text-center text-xs py-1.5 rounded border border-slate-200 dark:border-[#2A365C] outline-none mr-1"
            />
            <button onClick={handleBloomInsert} className="bg-[#4F8CFF] text-white px-3 py-1.5 rounded text-xs font-bold cursor-pointer">
              Insert
            </button>
            <button onClick={handleBloomSearch} className="bg-[#00D084] text-[#0B1020] px-3 py-1.5 rounded text-xs font-bold cursor-pointer">
              Check
            </button>
          </div>
        )}

        {['Skip List', 'Segment Tree'].includes(subType) && (
          <p className="text-xs text-slate-400 italic">
            Visual structural diagram of the {subType} model.
          </p>
        )}
      </div>

      {/* Visual Canvas */}
      <div className="flex-1 w-full flex items-center justify-center p-4">
        {subType === 'Trie' && renderTrie()}
        {subType === 'Union Find' && renderUnionFind()}
        {subType === 'Bloom Filter' && renderBloom()}
        {subType === 'Skip List' && renderSkipList()}
        {subType === 'Segment Tree' && renderSegmentTree()}
      </div>
    </div>
  );
};
