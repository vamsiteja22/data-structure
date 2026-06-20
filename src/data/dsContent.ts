import { DSInfo, DSType } from '../types';

export const dsContentData: Record<DSType, DSInfo> = {
  arrays: {
    id: 'arrays',
    name: 'Arrays',
    description: 'A contiguous block of memory where elements are stored sequentially with index numbers starting from 0.',
    beginnerExplanation: 'Think of an array like a row of reserved cinema seats. You know exactly where seat #3 is, but if you want to insert a new friend in the middle, everyone to the right has to scoot over one seat!',
    realLifeExample: 'Egg carton, parking lot spaces, or a lineup of books on a fixed shelf.',
    timeComplexityAvg: 'O(1) Access | O(n) Insertion/Deletion',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'arr-q1',
        question: 'Where should a new element be inserted if we want O(1) time complexity?',
        options: ['At the beginning (Index 0)', 'In the exact middle', 'At the very end of the array', 'At a random index'],
        correctAnswer: 2,
        explanation: 'Inserting at the end does not require shifting any existing elements, making it an O(1) operation!'
      },
      {
        id: 'arr-q2',
        question: 'Why does inserting at index 1 take O(n) time in an array of size N?',
        options: ['Because we must search for index 1 first', 'Because all elements after index 1 must shift right', 'Because memory needs to be deleted', 'Because arrays are non-linear'],
        correctAnswer: 1,
        explanation: 'Each element to the right of the insertion point must be moved to make space.'
      }
    ]
  },
  'linked-lists': {
    id: 'linked-lists',
    name: 'Linked Lists',
    description: 'A linear collection of data elements whose order is not given by their physical placement in memory. Instead, each node points to the next node.',
    beginnerExplanation: 'Think of a treasure hunt game! Clue #1 tells you where Clue #2 is buried, and Clue #2 tells you where Clue #3 is. They can be anywhere, as long as each points to the next!',
    realLifeExample: 'A scavenger hunt, a playlist where each song links to the next, or train cars coupled together.',
    timeComplexityAvg: 'O(n) Access | O(1) Insertion (if pointer known)',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'll-q1',
        question: 'Where should this node be inserted if we want to add a new Head?',
        options: ['Before the current head, pointing to it', 'At the very end of the tail', 'After the second node', 'Replacing the last node'],
        correctAnswer: 0,
        explanation: 'To prepend a node, you make the new node point to the current head, then update the head reference.'
      },
      {
        id: 'll-q2',
        question: 'What happens if you delete a node without updating the previous node\'s pointer?',
        options: ['The entire list speeds up', 'The rest of the list becomes unreachable (memory leak)', 'The previous node automatically finds the next one', 'Nothing changes'],
        correctAnswer: 1,
        explanation: 'If the pointer chain breaks, all subsequent nodes become lost in memory!'
      }
    ]
  },
  stack: {
    id: 'stack',
    name: 'Stack',
    description: 'A linear data structure that follows the Last-In-First-Out (LIFO) principle. Elements can only be added or removed from the top.',
    beginnerExplanation: 'Stack follows Last In First Out. The last item added is removed first. Think of a stack of clean plates in a cafeteria. You always grab the top plate, and when washing, you put new plates on top!',
    realLifeExample: 'The "Undo" button in your browser/text editor, or a stack of pancakes.',
    timeComplexityAvg: 'O(1) Push / Pop / Peek',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'stack-q1',
        question: 'Which element will pop first from a stack of [10, 20, 30] (where 30 was added last)?',
        options: ['10', '20', '30', 'None'],
        correctAnswer: 2,
        explanation: '30 is at the top of the stack because it was pushed last (Last-In, First-Out).'
      },
      {
        id: 'stack-q2',
        question: 'What is the name of the condition when you try to pop from an empty stack?',
        options: ['Stack Overflow', 'Stack Underflow', 'Deadlock', 'Segmentation Fault'],
        correctAnswer: 1,
        explanation: 'Stack Underflow occurs when you try to remove an element from a stack that has 0 items.'
      }
    ]
  },
  queue: {
    id: 'queue',
    name: 'Queue',
    description: 'A linear data structure that follows the First-In-First-Out (FIFO) principle. Elements enter at the rear and leave from the front.',
    beginnerExplanation: 'Think of people waiting in line at a grocery store checkout or bus stop. The first person who got in line is the first one to get served and leave!',
    realLifeExample: 'Waiting in line at an amusement park ride, or printer task queues.',
    timeComplexityAvg: 'O(1) Enqueue / Dequeue',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'queue-q1',
        question: 'Where does a new person join when Enqueue is called?',
        options: ['At the very front of the line', 'In the middle', 'At the rear (end) of the line', 'They replace the front person'],
        correctAnswer: 2,
        explanation: 'In a standard queue, new elements always join at the rear (tail).'
      },
      {
        id: 'queue-q2',
        question: 'If a queue has [A, B, C, D], who leaves first during a Dequeue?',
        options: ['Person A', 'Person B', 'Person C', 'Person D'],
        correctAnswer: 0,
        explanation: 'Person A was at the front, so they are served first (First-In, First-Out).'
      }
    ]
  },
  trees: {
    id: 'trees',
    name: 'Trees (BST)',
    description: 'A hierarchical structure where each node has a value, and child nodes are organized such that left children are smaller and right children are larger.',
    beginnerExplanation: 'Think of a family tree or an organizational chart in a company. The CEO is at the top (Root), Vice Presidents are below them, and managers branch out further down!',
    realLifeExample: 'File system directories on your computer (Folder -> Subfolder -> File).',
    timeComplexityAvg: 'O(log n) Search / Insert / Delete (Balanced)',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'tree-q1',
        question: 'In a Binary Search Tree (BST), where should a value smaller than the root be inserted?',
        options: ['In the right subtree', 'In the left subtree', 'Replacing the root', 'At the very bottom right'],
        correctAnswer: 1,
        explanation: 'In a BST, all values smaller than the current node go to the left, and larger values go to the right.'
      },
      {
        id: 'tree-q2',
        question: 'What is a node with no children called?',
        options: ['Root node', 'Parent node', 'Leaf node', 'Stem node'],
        correctAnswer: 2,
        explanation: 'A leaf node is at the very bottom of a branch and has no children.'
      }
    ]
  },
  graphs: {
    id: 'graphs',
    name: 'Graphs',
    description: 'A non-linear data structure consisting of nodes (vertices) and edges that connect them. Graphs can be directed or undirected.',
    beginnerExplanation: 'Think of a social network like Facebook or a map navigation app. People (or cities) are nodes, and friendships (or roads) are the connecting edges!',
    realLifeExample: 'Google Maps navigation, airline flight networks, or computer networks.',
    timeComplexityAvg: 'O(V + E) for BFS / DFS Traversal',
    spaceComplexityAvg: 'O(V)',
    quizzes: [
      {
        id: 'graph-q1',
        question: 'Which internal data structure does Breadth-First Search (BFS) use to keep track of nodes to visit?',
        options: ['Stack (LIFO)', 'Queue (FIFO)', 'Binary Tree', 'Hash Map'],
        correctAnswer: 1,
        explanation: 'BFS explores neighbors level by level, which requires a Queue (First-In, First-Out) to maintain order.'
      },
      {
        id: 'graph-q2',
        question: 'Which node is visited next in BFS after visiting the start node?',
        options: ['The farthest node in the graph', 'An unvisited direct neighbor of the start node', 'A random unvisited node', 'The start node again'],
        correctAnswer: 1,
        explanation: 'BFS immediately visits all adjacent, unvisited neighbor nodes before moving deeper.'
      }
    ]
  },
  'hash-tables': {
    id: 'hash-tables',
    name: 'Hash Tables',
    description: 'A data structure that implements an associative array, mapping keys to values using a hash function to compute an index into an array of buckets.',
    beginnerExplanation: 'Think of a library clerk who takes a book title, performs a quick math calculation on the letters, and instantly knows exact shelf #5 to place or find it without checking other shelves!',
    realLifeExample: 'Contact list on your phone (searching by name instantly), or a dictionary.',
    timeComplexityAvg: 'O(1) Average Search / Insert / Delete',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'hash-q1',
        question: 'What happens when two different keys generate the exact same hash index?',
        options: ['The table crashes', 'A Collision occurs (resolved by chaining or probing)', 'The older key is permanently deleted', 'The table doubles in size instantly'],
        correctAnswer: 1,
        explanation: 'This is called a collision. It is typically resolved by storing a linked list at that index (Chaining) or finding the next open slot (Probing).'
      },
      {
        id: 'hash-q2',
        question: 'Why are Hash Tables preferred over Arrays for lookups by unique key?',
        options: ['They use less memory', 'They offer O(1) average lookup time instead of O(n)', 'They keep elements perfectly sorted', 'They never have collisions'],
        correctAnswer: 1,
        explanation: 'Hash tables allow direct access via the hash function in O(1) time, whereas an unsorted array requires scanning O(n).'
      }
    ]
  },
  tries: {
    id: 'tries',
    name: 'Tries (Prefix Tree)',
    description: 'A tree-like data structure used to store an associative array where the keys are usually strings. Nodes store characters, creating shared prefix paths.',
    beginnerExplanation: 'Think of the search bar autocomplete on your phone. As you type "C" - "A" - "T", it narrows down possibilities step-by-step along a shared branch of words!',
    realLifeExample: 'Search engine autocomplete, spell checkers, and T9 dictionary on mobile phones.',
    timeComplexityAvg: 'O(M) where M is key length',
    spaceComplexityAvg: 'O(N * M)',
    quizzes: [
      {
        id: 'trie-q1',
        question: 'If we insert "CAT" and "CAR" into a Trie, how many child nodes will the root node have for these two words?',
        options: ['Two (one for each word)', 'One (the shared letter "C")', 'Six (all letters separate)', 'Three'],
        correctAnswer: 1,
        explanation: 'Both words start with "C", so they share the exact same root child node "C", branching off later at "T" and "R"!'
      },
      {
        id: 'trie-q2',
        question: 'What is the main advantage of a Trie over a Hash Table for string storage?',
        options: ['Tries use zero memory', 'Tries allow ultra-fast prefix matching (e.g., "all words starting with auto...")', 'Tries work with numbers better', 'Tries never need pointers'],
        correctAnswer: 1,
        explanation: 'Tries group words by prefix, making them perfect for autocomplete and prefix search.'
      }
    ]
  }
};
