export type DSType = 
  | 'arrays' 
  | 'linked-lists' 
  | 'stack' 
  | 'queue' 
  | 'trees' 
  | 'graphs' 
  | 'hash-tables' 
  | 'advanced'
  | 'sorting'
  | 'searching'
  | 'dashboard';

export interface StepDetails {
  stepNumber: number;
  title: string;
  whatHappened: string;
  // Visual state hints depending on the DS
  highlightIndices?: number[];
  secondaryIndices?: number[];
  shiftingIndices?: number[];
  tempValue?: any;
  tempPosition?: string; // e.g. 'holding', 'moving', 'inserted'
  arrayState?: any[];
  pointers?: { [key: string]: number }; // e.g. { head: 0, curr: 2 }
  codeSnippet?: string;
  visitedNodes?: string[];
  activeNode?: string;
  internalStorage?: string[]; // For graph BFS queue or DFS stack
}

export interface OperationState {
  operationName: string;
  timeComplexity: string;
  spaceComplexity: string;
  steps: StepDetails[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of options
  explanation: string;
}

export interface InterviewQuestion {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  hint: string;
  solution: string;
}

export interface DSInfo {
  id: DSType;
  name: string;
  description: string;
  beginnerExplanation: string;
  realLifeExample: string;
  timeComplexityAvg: string;
  spaceComplexityAvg: string;
  quizzes: QuizQuestion[];
  interviewQuestions?: InterviewQuestion[];
}

