import React from 'react';
import { OperationState, StepDetails } from '../../types';
import { Layers, Users } from 'lucide-react';

interface GraphVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

// 5 fixed nodes: A, B, C, D, E
// Connections: A-B, A-C, B-D, C-D, D-E
export const GraphVisualizer: React.FC<GraphVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const handleBFS = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    // BFS order from A: A -> B -> C -> D -> E
    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Start at Node A',
        whatHappened: `Enqueue starting node A into the BFS Queue.`,
        activeNode: 'A',
        visitedNodes: [],
        internalStorage: ['A'] // Queue
      },
      {
        stepNumber: 2,
        title: 'Step 2: Dequeue A & Visit Neighbors',
        whatHappened: `Dequeued A (marked visited). Found unvisited neighbors B and C. Enqueue B and C.`,
        activeNode: 'A',
        visitedNodes: ['A'],
        internalStorage: ['B', 'C']
      },
      {
        stepNumber: 3,
        title: 'Step 3: Dequeue B & Visit Neighbors',
        whatHappened: `Dequeued B (marked visited). Found unvisited neighbor D. Enqueue D.`,
        activeNode: 'B',
        visitedNodes: ['A', 'B'],
        internalStorage: ['C', 'D']
      },
      {
        stepNumber: 4,
        title: 'Step 4: Dequeue C',
        whatHappened: `Dequeued C (marked visited). Neighbor D is already in the queue.`,
        activeNode: 'C',
        visitedNodes: ['A', 'B', 'C'],
        internalStorage: ['D']
      },
      {
        stepNumber: 5,
        title: 'Step 5: Dequeue D & Visit Neighbors',
        whatHappened: `Dequeued D (marked visited). Found unvisited neighbor E. Enqueue E.`,
        activeNode: 'D',
        visitedNodes: ['A', 'B', 'C', 'D'],
        internalStorage: ['E']
      },
      {
        stepNumber: 6,
        title: 'Step 6: Dequeue E',
        whatHappened: `Dequeued E (marked visited). No unvisited neighbors remain.`,
        activeNode: 'E',
        visitedNodes: ['A', 'B', 'C', 'D', 'E'],
        internalStorage: []
      },
      {
        stepNumber: 7,
        title: 'Step 7: BFS Complete',
        whatHappened: `All reachable nodes visited successfully level by level using a Queue (FIFO).`,
        activeNode: undefined,
        visitedNodes: ['A', 'B', 'C', 'D', 'E'],
        internalStorage: []
      }
    ];

    setCurrentOp({
      operationName: 'BFS Traversal (Queue)',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      steps
    });
  };

  const handleDFS = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    // DFS order from A: A -> B -> D -> E -> C
    const steps: StepDetails[] = [
      {
        stepNumber: 1,
        title: 'Step 1: Start at Node A',
        whatHappened: `Push starting node A onto the DFS Stack.`,
        activeNode: 'A',
        visitedNodes: [],
        internalStorage: ['A'] // Stack
      },
      {
        stepNumber: 2,
        title: 'Step 2: Pop A & Push Neighbors',
        whatHappened: `Popped A (marked visited). Push neighbors C, then B onto the stack.`,
        activeNode: 'A',
        visitedNodes: ['A'],
        internalStorage: ['C', 'B'] // B is top
      },
      {
        stepNumber: 3,
        title: 'Step 3: Pop B & Push Neighbors',
        whatHappened: `Popped B (marked visited). Push neighbor D onto the stack.`,
        activeNode: 'B',
        visitedNodes: ['A', 'B'],
        internalStorage: ['C', 'D'] // D is top
      },
      {
        stepNumber: 4,
        title: 'Step 4: Pop D & Push Neighbors',
        whatHappened: `Popped D (marked visited). Push neighbor E onto the stack.`,
        activeNode: 'D',
        visitedNodes: ['A', 'B', 'D'],
        internalStorage: ['C', 'E'] // E is top
      },
      {
        stepNumber: 5,
        title: 'Step 5: Pop E',
        whatHappened: `Popped E (marked visited). No unvisited neighbors from E.`,
        activeNode: 'E',
        visitedNodes: ['A', 'B', 'D', 'E'],
        internalStorage: ['C'] // C is top
      },
      {
        stepNumber: 6,
        title: 'Step 6: Pop C',
        whatHappened: `Popped C (marked visited). All neighbors of C are already visited.`,
        activeNode: 'C',
        visitedNodes: ['A', 'B', 'D', 'E', 'C'],
        internalStorage: []
      },
      {
        stepNumber: 7,
        title: 'Step 7: DFS Complete',
        whatHappened: `All reachable nodes visited successfully depth-first using a Stack (LIFO).`,
        activeNode: undefined,
        visitedNodes: ['A', 'B', 'D', 'E', 'C'],
        internalStorage: []
      }
    ];

    setCurrentOp({
      operationName: 'DFS Traversal (Stack)',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      steps
    });
  };

  const currentStep = currentOp?.steps[currentStepIndex];
  const isQueue = currentOp?.operationName.includes('Queue');

  const nodes = [
    { id: 'A', label: 'Node A', x: 'left-1/2 -translate-x-1/2 top-6' },
    { id: 'B', label: 'Node B', x: 'left-16 top-32' },
    { id: 'C', label: 'Node C', x: 'right-16 top-32' },
    { id: 'D', label: 'Node D', x: 'left-1/2 -translate-x-1/2 top-56' },
    { id: 'E', label: 'Node E', x: 'left-1/2 -translate-x-1/2 top-80' },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[420px] p-6 select-none">
      {/* Operation input panel */}
      <div className="flex items-center justify-center gap-6 mb-12 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-lg w-full max-w-xl">
        {/* BFS */}
        <button
          onClick={handleBFS}
          className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer"
        >
          <Users className="w-4 h-4" />
          <span>BFS Traversal (Queue)</span>
        </button>

        {/* DFS */}
        <button
          onClick={handleDFS}
          className="bg-[#00D084] hover:bg-[#00B573] text-[#0B1020] px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-lg flex items-center gap-2 cursor-pointer"
        >
          <Layers className="w-4 h-4" />
          <span>DFS Traversal (Stack)</span>
        </button>
      </div>

      {/* Internal Storage Buffer (Queue / Stack View) */}
      {currentStep?.internalStorage !== undefined && (
        <div className="flex flex-wrap items-center gap-4 mb-8 bg-[#131A2E] p-4 rounded-2xl border border-[#1F2947] shadow-xl w-full max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F8CFF]">
            {isQueue ? <Users className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
            <span>Internal {isQueue ? 'Queue (FIFO)' : 'Stack (LIFO)'}:</span>
          </div>

          <div className="flex items-center gap-2 flex-1 min-h-[36px]">
            {currentStep.internalStorage.length === 0 ? (
              <span className="text-xs text-[#6C7D9F] italic">Buffer empty</span>
            ) : (
              currentStep.internalStorage.map((item, idx) => (
                <div key={idx} className="bg-[#0B1020] border border-[#2A365C] text-white font-bold font-mono px-3 py-1.5 rounded-xl text-sm shadow">
                  {item}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Main Canvas Visualization Area */}
      <div className="relative flex items-center justify-center w-full max-w-3xl min-h-[420px] bg-[#131A2E]/40 border border-[#1F2947] rounded-3xl backdrop-blur-sm shadow-2xl p-8">
        
        {/* Fixed SVG Edges */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {/* A to B */}
          <line x1="50%" y1="64" x2="25%" y2="160" stroke="#1F2947" strokeWidth="4" />
          {/* A to C */}
          <line x1="50%" y1="64" x2="75%" y2="160" stroke="#1F2947" strokeWidth="4" />
          {/* B to D */}
          <line x1="25%" y1="160" x2="50%" y2="256" stroke="#1F2947" strokeWidth="4" />
          {/* C to D */}
          <line x1="75%" y1="160" x2="50%" y2="256" stroke="#1F2947" strokeWidth="4" />
          {/* D to E */}
          <line x1="50%" y1="256" x2="50%" y2="352" stroke="#1F2947" strokeWidth="4" />
        </svg>

        {/* Fixed Nodes Container */}
        <div className="relative w-full h-[380px] z-10">
          {nodes.map((node) => {
            const isActive = currentStep?.activeNode === node.id;
            const isVisited = currentStep?.visitedNodes?.includes(node.id);

            let nodeStyle = "bg-[#131A2E] border-[#2A365C] text-white";
            if (isActive) {
              nodeStyle = "bg-[#4F8CFF]/20 border-[#4F8CFF] text-[#4F8CFF] shadow-lg shadow-[#4F8CFF]/30 scale-125 z-20";
            } else if (isVisited) {
              nodeStyle = "bg-[#00D084]/20 border-[#00D084] text-[#00D084]";
            }

            return (
              <div key={node.id} className={`absolute ${node.x} flex flex-col items-center gap-1.5 transition-all duration-300 ease-in-out`}>
                <div className={`w-16 h-16 rounded-3xl border-2 flex items-center justify-center font-bold text-xl transition-all duration-300 ease-in-out ${nodeStyle}`}>
                  {node.id}
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#8B98B8] bg-[#0B1020] px-2 py-0.5 rounded border border-[#1F2947]">
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
