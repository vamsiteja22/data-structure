import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Plus, GitPullRequest } from 'lucide-react';

interface TrieVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

interface TrieNode {
  char: string;
  isWord: boolean;
  children: { [key: string]: TrieNode };
}

// Initial Trie structure containing "CAT" and "CAR"
const initialTrie: TrieNode = {
  char: 'Root',
  isWord: false,
  children: {
    'C': {
      char: 'C',
      isWord: false,
      children: {
        'A': {
          char: 'A',
          isWord: false,
          children: {
            'T': { char: 'T', isWord: true, children: {} },
            'R': { char: 'R', isWord: true, children: {} }
          }
        }
      }
    }
  }
};

export const TrieVisualizer: React.FC<TrieVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [trieData, setTrieData] = useState<TrieNode>(initialTrie);
  const [insertWord, setInsertWord] = useState<string>('CAP');

  const handleInsert = () => {
    const word = insertWord.trim().toUpperCase();
    if (!word || word.length > 4) {
      alert('Please enter a word between 1 and 4 characters.');
      return;
    }

    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Start at Root Node',
        whatHappened: `Preparing to insert word "${word}". We begin at the Root node of the Trie.`,
        activeNode: 'Root',
        tempValue: word[0],
        arrayState: [trieData]
      }
    ];

    // Build deep copy to animate mutations
    const newTrie = JSON.parse(JSON.stringify(trieData));
    let curr = newTrie;
    let path = 'Root';

    for (let i = 0; i < word.length; i++) {
      const char = word[i];
      path += `-${char}`;

      if (curr.children[char]) {
        steps.push({
          stepNumber: steps.length + 1,
          title: `Step ${steps.length + 1}: Found Shared Prefix (${char})`,
          whatHappened: `Character "${char}" already exists as a child. Traversing down existing branch without allocating new memory.`,
          activeNode: path,
          tempValue: word[i + 1] || 'Done',
          arrayState: [JSON.parse(JSON.stringify(newTrie))]
        });
        curr = curr.children[char];
      } else {
        curr.children[char] = { char, isWord: false, children: {} };
        steps.push({
          stepNumber: steps.length + 1,
          title: `Step ${steps.length + 1}: Create New Node (${char})`,
          whatHappened: `Character "${char}" not found. Created a new child node for "${char}".`,
          activeNode: path,
          tempValue: word[i + 1] || 'Done',
          arrayState: [JSON.parse(JSON.stringify(newTrie))]
        });
        curr = curr.children[char];
      }
    }

    curr.isWord = true;
    steps.push({
      stepNumber: steps.length + 1,
      title: 'Step: Mark End of Word',
      whatHappened: `Set isWord = true on the final node "${word[word.length - 1]}". Word "${word}" successfully inserted into Trie!`,
      activeNode: path,
      tempValue: 'Done',
      arrayState: [newTrie]
    });

    setCurrentOp({
      operationName: `Insert Word "${word}"`,
      timeComplexity: `O(${word.length}) (Key Length)`,
      spaceComplexity: `O(${word.length})`,
      steps
    });
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const displayTrie = currentStep?.arrayState?.[0] || trieData;

  useEffect(() => {
    if (currentOp && currentStepIndex === currentOp.steps.length - 1) {
      if (currentStep?.arrayState?.[0]) {
        setTrieData(currentStep.arrayState[0]);
      }
    }
  }, [currentStepIndex, currentOp]);

  // Recursive render helper for Trie Nodes
  const renderTrie = (node: TrieNode, path: string = 'Root') => {
    const isActive = currentStep?.activeNode === path;
    let nodeStyle = "bg-[#131A2E] border-[#2A365C] text-white";
    if (isActive) {
      nodeStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/30 scale-110 z-20";
    } else if (node.isWord) {
      nodeStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";
    }

    return (
      <div key={path} className="flex flex-col items-center gap-6 relative transition-all duration-300 ease-in-out p-4">
        {/* Node Box */}
        <div className={`w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 font-bold text-xl transition-all duration-300 ease-in-out ${nodeStyle}`}>
          <span>{node.char}</span>
          {node.isWord && (
            <span className="text-[9px] bg-[#00D084] text-[#0B1020] px-1.5 py-0.5 rounded font-bold uppercase">
              Word
            </span>
          )}
        </div>

        {/* Children Container */}
        {Object.keys(node.children).length > 0 && (
          <div className="flex items-start justify-center gap-8 border-t-2 border-[#1F2947] pt-6 relative">
            {Object.entries(node.children).map(([childChar, childNode]) => 
              renderTrie(childNode, `${path}-${childChar}`)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex items-center justify-center gap-6 mb-12 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-xl">
        <div className="flex items-center gap-2 bg-[#0B1020] p-2 rounded-xl border border-[#1F2947]">
          <span className="text-xs font-semibold text-[#8B98B8] px-2">Insert Word</span>
          <input
            type="text"
            maxLength={4}
            value={insertWord}
            onChange={(e) => setInsertWord(e.target.value.toUpperCase())}
            placeholder="Word"
            className="w-20 bg-[#131A2E] border border-[#2A365C] rounded-lg px-2.5 py-1.5 text-xs text-white text-center focus:border-[#4F8CFF] outline-none font-bold"
          />
          <button
            onClick={handleInsert}
            className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Insert Trie</span>
          </button>
        </div>

        <div className="flex items-center gap-2 bg-[#0B1020] px-4 py-3 rounded-xl border border-[#1F2947]">
          <GitPullRequest className="w-4 h-4 text-[#4F8CFF]" />
          <span className="text-xs font-semibold text-[#8B98B8]">Shared Prefix Tree</span>
        </div>
      </div>

      {/* Main Canvas Visualization Area */}
      <div className="relative flex flex-col items-center justify-center w-full min-h-[340px]">
        {/* Temporary processing char */}
        <div className="h-16 mb-6 flex items-center justify-center w-full">
          {currentStep?.tempValue !== undefined && currentStep.tempValue !== null && (
            <div className="flex items-center gap-3 px-6 py-2.5 bg-gradient-to-r from-[#4F8CFF] to-[#00D084] rounded-2xl text-white font-bold shadow-xl border border-white/20 animate-bounce">
              <span className="text-xs opacity-90 uppercase tracking-wider">Active Character:</span>
              <span className="text-2xl font-mono">{currentStep.tempValue}</span>
            </div>
          )}
        </div>

        {/* Trie Tree Container */}
        <div className="flex flex-col items-center justify-center w-full max-w-5xl p-8 bg-[#131A2E]/40 border border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-2xl min-w-[360px] overflow-x-auto">
          {renderTrie(displayTrie)}
        </div>
      </div>
    </div>
  );
};
