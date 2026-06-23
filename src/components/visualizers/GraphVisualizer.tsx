import React, { useState, useEffect } from 'react';
import { OperationState, StepDetails } from '../../types';
import { Play } from 'lucide-react';

interface GraphVisualizerProps {
  currentOp: OperationState | null;
  setCurrentOp: (op: OperationState | null) => void;
  currentStepIndex: number;
  setCurrentStepIndex: (idx: number) => void;
  setIsPlaying: (play: boolean) => void;
}

type GraphType = 'Undirected' | 'Directed' | 'Weighted' | 'DAG';
type AlgorithmType = 'BFS' | 'DFS' | 'Dijkstra' | 'Prim' | 'Topological Sort';

interface Vertex {
  id: string;
  x: number;
  y: number;
  label: string;
}

interface Edge {
  u: string;
  v: string;
  weight?: number;
}

export const GraphVisualizer: React.FC<GraphVisualizerProps> = ({
  currentOp,
  setCurrentOp,
  currentStepIndex,
  setCurrentStepIndex,
  setIsPlaying
}) => {
  const [graphType, setGraphType] = useState<GraphType>('Undirected');
  const [algorithm, setAlgorithm] = useState<AlgorithmType>('BFS');

  // Vertices layout coordinates (A, B, C, D, E)
  const vertices: Vertex[] = [
    { id: 'A', x: 50, y: 120, label: 'A' },
    { id: 'B', x: 150, y: 50, label: 'B' },
    { id: 'C', x: 150, y: 190, label: 'C' },
    { id: 'D', x: 250, y: 50, label: 'D' },
    { id: 'E', x: 250, y: 190, label: 'E' }
  ];

  // Base edges
  const undirectedEdges: Edge[] = [
    { u: 'A', v: 'B', weight: 4 },
    { u: 'A', v: 'C', weight: 2 },
    { u: 'B', v: 'C', weight: 1 },
    { u: 'B', v: 'D', weight: 5 },
    { u: 'C', v: 'E', weight: 3 },
    { u: 'D', v: 'E', weight: 2 }
  ];

  const directedEdges: Edge[] = [
    { u: 'A', v: 'B', weight: 4 },
    { u: 'A', v: 'C', weight: 2 },
    { u: 'C', v: 'B', weight: 1 },
    { u: 'B', v: 'D', weight: 5 },
    { u: 'C', v: 'E', weight: 3 },
    { u: 'E', v: 'D', weight: 2 }
  ];

  const edges = (graphType === 'Directed' || graphType === 'DAG') ? directedEdges : undirectedEdges;

  useEffect(() => {
    setCurrentOp(null);
  }, [graphType, algorithm]);

  // Step Generators
  const handleRunAlgorithm = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);

    const steps: StepDetails[] = [];
    const visited: string[] = [];

    if (algorithm === 'BFS') {
      // Start A -> visit B, C -> visit D, E
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Start at A',
        whatHappened: 'Initialize BFS queue with node A. Mark A as visited.',
        visitedNodes: ['A'],
        activeNode: 'A',
        internalStorage: ['A']
      });

      steps.push({
        stepNumber: 2,
        title: 'Step 2: Pop A, Visit Neighbors',
        whatHappened: 'Pop A. Check unvisited neighbors: B and C. Add them to queue and mark visited.',
        visitedNodes: ['A', 'B', 'C'],
        activeNode: 'A',
        internalStorage: ['B', 'C']
      });

      steps.push({
        stepNumber: 3,
        title: 'Step 3: Pop B, Visit Neighbors',
        whatHappened: 'Pop B. Check neighbors of B. Neighbor D is unvisited, add to queue and mark visited.',
        visitedNodes: ['A', 'B', 'C', 'D'],
        activeNode: 'B',
        internalStorage: ['C', 'D']
      });

      steps.push({
        stepNumber: 4,
        title: 'Step 4: Pop C, Visit Neighbors',
        whatHappened: 'Pop C. Check neighbors. Neighbor E is unvisited, add to queue and mark visited.',
        visitedNodes: ['A', 'B', 'C', 'D', 'E'],
        activeNode: 'C',
        internalStorage: ['D', 'E']
      });

      steps.push({
        stepNumber: 5,
        title: 'BFS Complete',
        whatHappened: 'Queue is empty. BFS completed successfully. Traversal sequence: A, B, C, D, E.',
        visitedNodes: ['A', 'B', 'C', 'D', 'E'],
        internalStorage: []
      });

      setCurrentOp({
        operationName: 'BFS Traversal (A)',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        steps
      });

    } else if (algorithm === 'DFS') {
      // Start A -> depth first to B -> D -> E -> C
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Start at A',
        whatHappened: 'Push A onto DFS recursion stack. Mark A visited.',
        visitedNodes: ['A'],
        activeNode: 'A',
        internalStorage: ['A']
      });

      steps.push({
        stepNumber: 2,
        title: 'Step 2: Traverse to neighbor B',
        whatHappened: 'Visit unvisited neighbor B. Push B onto stack. Mark B visited.',
        visitedNodes: ['A', 'B'],
        activeNode: 'B',
        internalStorage: ['A', 'B']
      });

      steps.push({
        stepNumber: 3,
        title: 'Step 3: Traverse to neighbor D',
        whatHappened: 'Visit unvisited neighbor D of node B. Push D onto stack. Mark D visited.',
        visitedNodes: ['A', 'B', 'D'],
        activeNode: 'D',
        internalStorage: ['A', 'B', 'D']
      });

      steps.push({
        stepNumber: 4,
        title: 'Step 4: Traverse to neighbor E',
        whatHappened: 'Visit unvisited neighbor E of node D. Push E onto stack. Mark E visited.',
        visitedNodes: ['A', 'B', 'D', 'E'],
        activeNode: 'E',
        internalStorage: ['A', 'B', 'D', 'E']
      });

      steps.push({
        stepNumber: 5,
        title: 'Step 5: Traverse to neighbor C',
        whatHappened: 'Visit unvisited neighbor C of node E. Push C. Mark C visited.',
        visitedNodes: ['A', 'B', 'D', 'E', 'C'],
        activeNode: 'C',
        internalStorage: ['A', 'B', 'D', 'E', 'C']
      });

      steps.push({
        stepNumber: 6,
        title: 'DFS Complete',
        whatHappened: 'All nodes visited. Backtrack and pop everything off DFS stack.',
        visitedNodes: ['A', 'B', 'D', 'E', 'C'],
        internalStorage: []
      });

      setCurrentOp({
        operationName: 'DFS Traversal (A)',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        steps
      });

    } else if (algorithm === 'Dijkstra') {
      // Shortest path A -> E. A(0), C(2), B(3 via C), E(5 via C), D(7 via E)
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Set initial distances',
        whatHappened: 'Initialize: dist[A] = 0, all others = ∞. Mark all nodes unvisited.',
        activeNode: 'A',
        visitedNodes: [],
        internalStorage: ['dist[A]=0', 'dist[B]=∞', 'dist[C]=∞', 'dist[D]=∞', 'dist[E]=∞']
      });

      steps.push({
        stepNumber: 2,
        title: 'Step 2: Relax edges from A',
        whatHappened: 'Visit A. Relax edges: dist[B] = min(∞, 0+4) = 4, dist[C] = min(∞, 0+2) = 2. A visited.',
        activeNode: 'A',
        visitedNodes: ['A'],
        internalStorage: ['dist[A]=0', 'dist[B]=4', 'dist[C]=2', 'dist[D]=∞', 'dist[E]=∞']
      });

      steps.push({
        stepNumber: 3,
        title: 'Step 3: Select next smallest (C)',
        whatHappened: 'Select unvisited C (dist=2). Relax C neighbors: dist[B] = min(4, 2+1) = 3. dist[E] = min(∞, 2+3) = 5. C visited.',
        activeNode: 'C',
        visitedNodes: ['A', 'C'],
        internalStorage: ['dist[A]=0', 'dist[B]=3', 'dist[C]=2', 'dist[D]=∞', 'dist[E]=5']
      });

      steps.push({
        stepNumber: 4,
        title: 'Step 4: Select B (dist=3)',
        whatHappened: 'Select unvisited B (dist=3). Relax neighbors: dist[D] = min(∞, 3+5) = 8. B visited.',
        activeNode: 'B',
        visitedNodes: ['A', 'C', 'B'],
        internalStorage: ['dist[A]=0', 'dist[B]=3', 'dist[C]=2', 'dist[D]=8', 'dist[E]=5']
      });

      steps.push({
        stepNumber: 5,
        title: 'Step 5: Select E (dist=5)',
        whatHappened: 'Select unvisited E (dist=5). Relax neighbors: dist[D] = min(8, 5+2) = 7. E visited.',
        activeNode: 'E',
        visitedNodes: ['A', 'C', 'B', 'E'],
        internalStorage: ['dist[A]=0', 'dist[B]=3', 'dist[C]=2', 'dist[D]=7', 'dist[E]=5']
      });

      steps.push({
        stepNumber: 6,
        title: 'Dijkstra Complete',
        whatHappened: 'All nodes visited. Shortest path to E is A -> C -> E (Total Cost: 5).',
        visitedNodes: ['A', 'C', 'B', 'E', 'D'],
        internalStorage: ['dist[A]=0', 'dist[B]=3', 'dist[C]=2', 'dist[D]=7', 'dist[E]=5']
      });

      setCurrentOp({
        operationName: "Dijkstra's Shortest Path",
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
        steps
      });

    } else if (algorithm === 'Prim') {
      // Prim's MST: select A-C (2), then B-C (1), then C-E (3), then D-E (2). Total MST cost: 8.
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Start with A',
        whatHappened: 'Add A to MST. Available edges: A-B (4), A-C (2).',
        activeNode: 'A',
        visitedNodes: ['A'],
        internalStorage: ['MST edges: None']
      });

      steps.push({
        stepNumber: 2,
        title: 'Step 2: Select edge A-C',
        whatHappened: 'Select smallest edge A-C (weight 2). Add C to MST. Available edges: C-B (1), C-E (3), A-B (4).',
        activeNode: 'C',
        visitedNodes: ['A', 'C'],
        internalStorage: ['MST edges: A-C']
      });

      steps.push({
        stepNumber: 3,
        title: 'Step 3: Select edge B-C',
        whatHappened: 'Select smallest edge B-C (weight 1). Add B to MST. Available edges: C-E (3), B-D (5).',
        activeNode: 'B',
        visitedNodes: ['A', 'C', 'B'],
        internalStorage: ['MST edges: A-C, B-C']
      });

      steps.push({
        stepNumber: 4,
        title: 'Step 4: Select edge C-E',
        whatHappened: 'Select smallest edge C-E (weight 3). Add E to MST. Available edges: E-D (2), B-D (5).',
        activeNode: 'E',
        visitedNodes: ['A', 'C', 'B', 'E'],
        internalStorage: ['MST edges: A-C, B-C, C-E']
      });

      steps.push({
        stepNumber: 5,
        title: 'Step 5: Select edge E-D',
        whatHappened: 'Select smallest edge E-D (weight 2). Add D to MST. All vertices visited!',
        activeNode: 'D',
        visitedNodes: ['A', 'C', 'B', 'E', 'D'],
        internalStorage: ['MST edges: A-C, B-C, C-E, E-D (Total weight: 8)']
      });

      setCurrentOp({
        operationName: "Prim's MST",
        timeComplexity: 'O(E log V)',
        spaceComplexity: 'O(V)',
        steps
      });

    } else if (algorithm === 'Topological Sort') {
      // Topological sort on DAG (directed,acyclic)
      // Indegree: A(0), B(2), C(1), D(2), E(1). Wait, DAG edges: A->B, A->C, C->B, B->D, C->E, E->D
      // Order: A, C, B, E, D
      steps.push({
        stepNumber: 1,
        title: 'Step 1: Compute Indegrees',
        whatHappened: 'Indegrees: A:0, B:2, C:1, D:2, E:1. Add A (indegree 0) to queue.',
        internalStorage: ['Queue: [A]', 'Indegrees: A:0, B:2, C:1, D:2, E:1']
      });

      steps.push({
        stepNumber: 2,
        title: 'Step 2: Pop A, Decrement Neighbors',
        whatHappened: 'Pop A (First sorted). Decrement neighbors: B indegree 1, C indegree 0. Add C to queue.',
        visitedNodes: ['A'],
        internalStorage: ['Queue: [C]', 'Sorted: A']
      });

      steps.push({
        stepNumber: 3,
        title: 'Step 3: Pop C, Decrement Neighbors',
        whatHappened: 'Pop C. Decrement neighbors: B indegree 0, E indegree 0. Add B and E to queue.',
        visitedNodes: ['A', 'C'],
        internalStorage: ['Queue: [B, E]', 'Sorted: A, C']
      });

      steps.push({
        stepNumber: 4,
        title: 'Step 4: Pop B, Decrement Neighbors',
        whatHappened: 'Pop B. Decrement neighbors: D indegree 1.',
        visitedNodes: ['A', 'C', 'B'],
        internalStorage: ['Queue: [E]', 'Sorted: A, C, B']
      });

      steps.push({
        stepNumber: 5,
        title: 'Step 5: Pop E, Decrement Neighbors',
        whatHappened: 'Pop E. Decrement neighbors: D indegree 0. Add D to queue.',
        visitedNodes: ['A', 'C', 'B', 'E'],
        internalStorage: ['Queue: [D]', 'Sorted: A, C, B, E']
      });

      steps.push({
        stepNumber: 6,
        title: 'Topological Sort Complete',
        whatHappened: 'Queue empty. Final topological order: A -> C -> B -> E -> D.',
        visitedNodes: ['A', 'C', 'B', 'E', 'D'],
        internalStorage: ['Final Sorted Order: A, C, B, E, D']
      });

      setCurrentOp({
        operationName: 'Topological Sort (Kahn Algorithm)',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        steps
      });
    }
  };

  const currentStep = currentOp?.steps[currentStepIndex];

  return (
    <div className="flex flex-col items-center w-full min-h-[400px]">
      {/* Selection bar */}
      <div className="flex flex-wrap gap-5 mb-6 justify-center">
        {/* Graph Sub-type */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400 font-bold uppercase">Structure:</span>
          <div className="flex border border-slate-200 dark:border-[#2A365C] rounded-lg overflow-hidden text-xs">
            {(['Undirected', 'Directed', 'Weighted', 'DAG'] as GraphType[]).map((t) => (
              <button
                key={t}
                onClick={() => setGraphType(t)}
                className={`px-3 py-1 font-bold cursor-pointer transition-all ${
                  graphType === t ? 'bg-[#4F8CFF] text-white' : 'bg-white dark:bg-[#131A2E] dark:text-white opacity-70'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Algorithm type */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-400 font-bold uppercase">Algorithm:</span>
          <div className="flex border border-slate-200 dark:border-[#2A365C] rounded-lg overflow-hidden text-xs">
            {(['BFS', 'DFS', 'Dijkstra', 'Prim', 'Topological Sort'] as AlgorithmType[]).map((alg) => {
              if (alg === 'Topological Sort' && graphType !== 'DAG') return null;
              return (
                <button
                  key={alg}
                  onClick={() => setAlgorithm(alg)}
                  className={`px-3 py-1 font-bold cursor-pointer transition-all ${
                    algorithm === alg ? 'bg-[#00D084] text-[#0B1020]' : 'bg-white dark:bg-[#131A2E] dark:text-white opacity-70'
                  }`}
                >
                  {alg}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action panel */}
      <div className="flex justify-center mb-8 w-full max-w-xl">
        <button
          onClick={handleRunAlgorithm}
          className="bg-[#4F8CFF] hover:bg-[#3B7BFF] text-white px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow cursor-pointer transition-all"
        >
          <Play className="w-4 h-4" /> Run {algorithm} Simulation
        </button>
      </div>

      {/* Log and visual displays */}
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl p-6 bg-white dark:bg-[#131A2E]/20 border border-slate-200 dark:border-[#1F2947] rounded-3xl backdrop-blur-sm min-h-[300px]">
        
        {/* Left Side: Live Storage Stack / Queue display */}
        <div className="w-full md:w-56 flex flex-col gap-3">
          <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider">
            {algorithm === 'BFS' ? 'BFS Queue' : algorithm === 'DFS' ? 'DFS Stack' : 'Algorithm State'}
          </span>
          <div className="flex-1 bg-black/10 dark:bg-black/25 border border-slate-200 dark:border-[#2A365C] rounded-xl p-3.5 flex flex-col gap-1.5 min-h-[120px] text-xs">
            {currentStep?.internalStorage ? (
              currentStep.internalStorage.map((item, idx) => (
                <div key={idx} className="bg-white dark:bg-[#131A2E] text-slate-800 dark:text-white px-2.5 py-1.5 rounded border border-slate-200 dark:border-[#2A365C] font-mono">
                  {item}
                </div>
              ))
            ) : (
              <span className="italic text-slate-400 opacity-60 text-xs">Idle / Simulation not run</span>
            )}
          </div>
        </div>

        {/* Right Side: Large Graph Canvas */}
        <div className="flex-1 flex justify-center items-center relative min-h-[220px]">
          <svg className="w-full max-w-lg h-60" viewBox="0 0 300 240">
            {/* Arrows definitions for directed edges */}
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="17" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 2 L 10 5 L 0 8 z" fill="#6C7D9F" />
              </marker>
              <marker id="arrow-highlight" viewBox="0 0 10 10" refX="17" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 2 L 10 5 L 0 8 z" fill="#4F8CFF" />
              </marker>
            </defs>

            {/* Edge paths */}
            {edges.map((edge, idx) => {
              const uNode = vertices.find(v => v.id === edge.u)!;
              const vNode = vertices.find(v => v.id === edge.v)!;
              
              const isDirected = graphType === 'Directed' || graphType === 'DAG';
              const isWeighted = graphType === 'Weighted';

              // check if edge connects visited nodes in active operation
              const isUVisited = currentStep?.visitedNodes?.includes(edge.u);
              const isVVisited = currentStep?.visitedNodes?.includes(edge.v);
              const isHighlighted = isUVisited && isVVisited;

              return (
                <g key={idx}>
                  <line
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    stroke={isHighlighted ? "#4F8CFF" : "#2A365C"}
                    strokeWidth={isHighlighted ? "2.5" : "1.5"}
                    markerEnd={isDirected ? (isHighlighted ? "url(#arrow-highlight)" : "url(#arrow)") : undefined}
                  />
                  {isWeighted && (
                    <text
                      x={(uNode.x + vNode.x) / 2}
                      y={(uNode.y + vNode.y) / 2 - 4}
                      fill="#e59e0b"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {edge.weight}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Vertices circles */}
            {vertices.map((vertex) => {
              const isVisited = currentStep?.visitedNodes?.includes(vertex.id);
              const isActive = currentStep?.activeNode === vertex.id;

              let fillColor = "#131A2E";
              let strokeColor = "#2A365C";
              let textColor = "#ffffff";

              if (isActive) {
                fillColor = "#4F8CFF";
                strokeColor = "#ffffff";
              } else if (isVisited) {
                fillColor = "#00D084";
                strokeColor = "#00D084";
                textColor = "#0B1020";
              }

              return (
                <g key={vertex.id} className="transition-all duration-300">
                  <circle
                    cx={vertex.x}
                    cy={vertex.y}
                    r="14"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth="2"
                  />
                  <text
                    x={vertex.x}
                    y={vertex.y + 4}
                    textAnchor="middle"
                    fill={textColor}
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {vertex.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
