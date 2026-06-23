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
    ],
    interviewQuestions: [
      {
        id: 'arr-i1',
        title: 'Two Sum',
        difficulty: 'Easy',
        description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
        hint: 'Use a hash map to store the elements you have seen so far and their indices. For each element, check if (target - num) is in the map.',
        solution: `// Python Solution
def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`
      },
      {
        id: 'arr-i2',
        title: 'Rotate Image / 2D Matrix',
        difficulty: 'Medium',
        description: 'You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise) in-place.',
        hint: 'First, transpose the matrix (swap matrix[i][j] with matrix[j][i]). Then, reverse each row.',
        solution: `// JavaScript Solution
function rotate(matrix) {
    const n = matrix.length;
    // Transpose
    for (let i = 0; i < n; i++) {
        for (let j = i; j < n; j++) {
            let temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }
    // Reverse each row
    for (let i = 0; i < n; i++) {
        matrix[i].reverse();
    }
}`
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
    ],
    interviewQuestions: [
      {
        id: 'll-i1',
        title: 'Reverse a Linked List',
        difficulty: 'Easy',
        description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
        hint: 'Use three pointers: prev (null), curr (head), and next (null). Iterate through, store next node, change curr.next to prev, then shift prev and curr forward.',
        solution: `// C++ Solution
ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`
      },
      {
        id: 'll-i2',
        title: 'Detect Cycle in Linked List',
        difficulty: 'Medium',
        description: 'Given head, the head of a linked list, determine if the linked list has a cycle in it.',
        hint: "Use Floyd's Cycle-Finding Algorithm (slow and fast pointer). Slow moves 1 step at a time, fast moves 2 steps. If they meet, there is a cycle.",
        solution: `// Java Solution
public boolean hasCycle(ListNode head) {
    if (head == null) return false;
    ListNode slow = head;
    ListNode fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            return true;
        }
    }
    return false;
}`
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
    ],
    interviewQuestions: [
      {
        id: 'stack-i1',
        title: 'Valid Parentheses',
        difficulty: 'Easy',
        description: 'Given a string s containing just the characters brackets, determine if the input string is valid.',
        hint: 'Use a stack. Push opening brackets to the stack, and when you encounter a closing bracket, pop from the stack and verify it matches.',
        solution: `// JavaScript Solution
function isValid(s) {
    const stack = [];
    const mapping = { ')': '(', '}': '{', ']': '[' };
    for (let char of s) {
        if (char in mapping) {
            const topElement = stack.length > 0 ? stack.pop() : '#';
            if (mapping[char] !== topElement) return false;
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}`
      }
    ]
  },
  queue: {
    id: 'queue',
    name: 'Queue',
    description: 'A data structure that follows the First-In-First-Out (FIFO) principle. Elements enter at the rear and leave from the front.',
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
    ],
    interviewQuestions: [
      {
        id: 'queue-i1',
        title: 'Implement Stack using Queues',
        difficulty: 'Medium',
        description: 'Implement a Last-In-First-Out (LIFO) stack using only standard queue operations (enqueue, dequeue, size, peek).',
        hint: 'Use a single queue. When pushing, append to the queue, and then dequeue all previous elements and enqueue them back to reverse the order.',
        solution: `// Python Solution
from collections import deque
class MyStack:
    def __init__(self):
        self.q = deque()
    def push(self, x: int) -> None:
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())
    def pop(self) -> int:
        return self.q.popleft()
    def top(self) -> int:
        return self.q[0]
    def empty(self) -> bool:
        return not self.q`
      }
    ]
  },
  trees: {
    id: 'trees',
    name: 'Trees & Heaps',
    description: 'Hierarchical structures that contain parent-child node connections. Perfect for fast searching, sorting, and representing range intervals.',
    beginnerExplanation: 'Think of a family tree, or a computer file directory (C: drive -> folders -> files). Elements branch out downwards, ensuring you can skip entire sub-directories to find a file!',
    realLifeExample: 'HTML DOM tree, folder structures, or autocomplete dictionary tries.',
    timeComplexityAvg: 'O(log n) Search / Insert (Balanced)',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'tree-q1',
        question: 'In a Binary Search Tree (BST), what makes a node distinct?',
        options: ['All left descendants are smaller than it, all right descendants are larger', 'It has at least 3 children', 'It must have color labels red/black', 'It is always sorted alphabetically'],
        correctAnswer: 0,
        explanation: 'A BST enforces that left subtrees contain keys smaller than the node, and right subtrees contain keys larger.'
      },
      {
        id: 'tree-q2',
        question: 'What is the characteristic property of a Max Heap?',
        options: ['Left child is larger than right child', 'Every node is larger than or equal to its children', 'All nodes have exactly 2 leaf children', 'It maintains elements in a circle'],
        correctAnswer: 1,
        explanation: 'In a Max Heap, the root node has the maximum value, and every node is greater than or equal to its children.'
      }
    ],
    interviewQuestions: [
      {
        id: 'tree-i1',
        title: 'Lowest Common Ancestor of a BST',
        difficulty: 'Easy',
        description: 'Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes p and q.',
        hint: 'Start at the root. If both p and q are smaller than current node, go left. If both are larger, go right. Otherwise, the current node is the LCA.',
        solution: `// C++ Solution
TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root) return nullptr;
    if (p->val < root->val && q->val < root->val) {
        return lowestCommonAncestor(root->left, p, q);
    }
    if (p->val > root->val && q->val > root->val) {
        return lowestCommonAncestor(root->right, p, q);
    }
    return root;
}`
      }
    ]
  },
  graphs: {
    id: 'graphs',
    name: 'Graphs',
    description: 'A collection of nodes (vertices) and the paths (edges) connecting them. Ideal for network routing, social connections, and flight paths.',
    beginnerExplanation: 'Think of a subway map or social network! The stations (or people) are nodes, and the train tracks (or friendships) are paths that link them together!',
    realLifeExample: 'LinkedIn connection networks, routing algorithms in Google Maps, or airline routes.',
    timeComplexityAvg: 'O(V + E) for BFS / DFS',
    spaceComplexityAvg: 'O(V + E)',
    quizzes: [
      {
        id: 'graph-q1',
        question: 'Which traversal algorithm is ideal for finding the shortest path in an unweighted graph?',
        options: ['DFS (Depth First Search)', 'BFS (Breadth First Search)', 'Inorder Traversal', 'Kruskal Algorithm'],
        correctAnswer: 1,
        explanation: 'BFS explores nodes level-by-level, ensuring that the first time a target node is visited, it represents the shortest path in terms of edge count.'
      },
      {
        id: 'graph-q2',
        question: 'What is the purpose of Dijkstra\'s algorithm?',
        options: ['Detect if graph is cyclic', 'Find shortest path in graphs with positive edge weights', 'Generate a random graph grid', 'Perform topological sorting'],
        correctAnswer: 1,
        explanation: "Dijkstra's algorithm finds the shortest path from a single source node to all other nodes in weighted graphs with non-negative weights."
      }
    ],
    interviewQuestions: [
      {
        id: 'graph-i1',
        title: 'Clone Graph',
        difficulty: 'Medium',
        description: 'Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph.',
        hint: 'Use a hash map to map original nodes to cloned nodes, and perform a DFS or BFS traversal to construct the clone node links recursively.',
        solution: `// Java Solution
class Solution {
    private HashMap<Node, Node> visited = new HashMap();
    public Node cloneGraph(Node node) {
        if (node == null) return null;
        if (visited.containsKey(node)) return visited.get(node);
        Node cloneNode = new Node(node.val, new ArrayList());
        visited.put(node, cloneNode);
        for (Node neighbor : node.neighbors) {
            cloneNode.neighbors.add(cloneGraph(neighbor));
        }
        return cloneNode;
    }
}`
      }
    ]
  },
  'hash-tables': {
    id: 'hash-tables',
    name: 'Hash Tables',
    description: 'A key-value data structure mapping unique keys to indices using a hash mathematical function for constant-time search.',
    beginnerExplanation: 'Think of a dictionary! You compute a code from a word to jump straight to the exact page, instead of reading through page #1 all the way to page #300!',
    realLifeExample: 'Phonebook app search, database indices, or browser cookie maps.',
    timeComplexityAvg: 'O(1) Average Search / Insertion',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'hash-q1',
        question: 'What is a hash collision?',
        options: ['When a hash function crashes due to memory overflow', 'When two different keys map to the exact same array index', 'When keys are sorted alphabetically', 'When keys are negative numbers'],
        correctAnswer: 1,
        explanation: 'Collisions are inevitable because we map an infinite set of keys to a finite array size. We resolve them using chaining (linked list buckets) or probing.'
      }
    ],
    interviewQuestions: [
      {
        id: 'hash-i1',
        title: 'Group Anagrams',
        difficulty: 'Medium',
        description: 'Given an array of strings, group the anagrams together. You can return the answer in any order.',
        hint: 'Sort each string alphabetically to use as a key in a hash map. Group original strings that share the same sorted key.',
        solution: `// Python Solution
from collections import defaultdict
def groupAnagrams(strs):
    ans = defaultdict(list)
    for s in strs:
        key = "".join(sorted(s))
        ans[key].append(s)
    return list(ans.values())`
      }
    ]
  },
  advanced: {
    id: 'advanced',
    name: 'Advanced Structures',
    description: 'Highly optimized structures like tries, disjoint sets (Union-Find), skip lists, Bloom filters, segment trees, and Fenwick trees.',
    beginnerExplanation: 'Think of the search bar autocomplete on your phone. As you type "C" - "A" - "T", it narrows down words step-by-step along a shared prefix tree (Trie)!',
    realLifeExample: 'Search engine autocomplete, routing tables, ip range matching, database query planners.',
    timeComplexityAvg: 'O(log n) or O(k) operations',
    spaceComplexityAvg: 'O(n)',
    quizzes: [
      {
        id: 'adv-q1',
        question: 'What is the main benefit of a Bloom Filter?',
        options: ['It guarantees absolute accuracy of item presence', 'It has extremely low space consumption and tells if an item is definitely NOT present', 'It sorts keys in descending order', 'It can store actual strings without using bytes'],
        correctAnswer: 1,
        explanation: 'Bloom filters are probabilistic. They can return false positives (might be in set) but NEVER false negatives (definitely not in set), utilizing highly compressed bit vectors.'
      }
    ],
    interviewQuestions: [
      {
        id: 'adv-i1',
        title: 'Implement Trie (Prefix Tree)',
        difficulty: 'Medium',
        description: 'Implement a trie with insert, search, and startsWith methods.',
        hint: 'Use a nested class TrieNode containing an array of 26 children (or a map) and a boolean isWord indicating the end of a valid word.',
        solution: `// JavaScript Solution
class TrieNode {
    constructor() {
        this.children = {};
        this.isWord = false;
    }
}
class Trie {
    constructor() {
        this.root = new TrieNode();
    }
    insert(word) {
        let curr = this.root;
        for (let char of word) {
            if (!curr.children[char]) curr.children[char] = new TrieNode();
            curr = curr.children[char];
        }
        curr.isWord = true;
    }
    search(word) {
        let curr = this.root;
        for (let char of word) {
            if (!curr.children[char]) return false;
            curr = curr.children[char];
        }
        return curr.isWord;
    }
}`
      }
    ]
  },
  sorting: {
    id: 'sorting',
    name: 'Sorting Algorithms',
    description: 'Algorithms designed to arrange elements of a list in a specific order (e.g. ascending or descending).',
    beginnerExplanation: 'Think of sorting a hand of playing cards! You might scan for the smallest card and put it first (Selection Sort), or swap adjacent out-of-order cards (Bubble Sort) until they are all arranged!',
    realLifeExample: 'Arranging contact names alphabetically, sorting price displays on shopping apps, or leaderboards.',
    timeComplexityAvg: 'O(n log n) Best/Avg | O(n²) Worst',
    spaceComplexityAvg: 'O(log n) or O(1)',
    quizzes: [
      {
        id: 'sort-q1',
        question: 'Which sorting algorithm has a guaranteed O(n log n) time complexity in all cases (best, average, and worst)?',
        options: ['Quicksort', 'Bubble Sort', 'Merge Sort', 'Insertion Sort'],
        correctAnswer: 2,
        explanation: 'Merge Sort recursively divides the array in half and merges them in linear time, resulting in O(n log n) worst-case performance.'
      },
      {
        id: 'sort-q2',
        question: 'What is a "stable" sorting algorithm?',
        options: ['One that does not crash on large data', 'One that preserves the relative order of duplicate elements', 'One that operates in O(1) space complexity', 'One that only works on integers'],
        correctAnswer: 1,
        explanation: 'A sorting algorithm is stable if two elements with equal values remain in the same relative order after sorting as they did before.'
      }
    ],
    interviewQuestions: [
      {
        id: 'sort-i1',
        title: 'Merge Sorted Array',
        difficulty: 'Easy',
        description: 'Given two sorted integer arrays nums1 and nums2, merge nums2 into nums1 as one sorted array.',
        hint: 'Start from the back of both arrays (right-to-left) to avoid overwriting elements in nums1. Compare elements and place the larger at the tail indices.',
        solution: `// C++ Solution
void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
    int i = m - 1;
    int j = n - 1;
    int k = m + n - 1;
    while (i >= 0 && j >= 0) {
        if (nums1[i] > nums2[j]) {
            nums1[k--] = nums1[i--];
        } else {
            nums1[k--] = nums2[j--];
        }
    }
    while (j >= 0) {
        nums1[k--] = nums2[j--];
    }
}`
      }
    ]
  },
  searching: {
    id: 'searching',
    name: 'Searching Algorithms',
    description: 'Methods used to locate target items within arrays, trees, or tables.',
    beginnerExplanation: 'Think of looking up a name in a physical phone directory. Instead of turning page 1, 2, 3... (Linear Search), you open the middle, see if the name starts with M, and instantly discard half the book (Binary Search)!',
    realLifeExample: 'Searching for a file name on your PC, matching database query keys, or checking dictionary definitions.',
    timeComplexityAvg: 'O(log n) for Binary | O(n) for Linear',
    spaceComplexityAvg: 'O(1)',
    quizzes: [
      {
        id: 'search-q1',
        question: 'What prerequisite is required before executing Binary Search?',
        options: ['Array must be empty', 'Array elements must be sorted', 'Array must represent a tree', 'Array must not contain duplicate items'],
        correctAnswer: 1,
        explanation: 'Binary Search depends on order to determine whether to search the left half or right half of the values. If unsorted, it cannot narrow indices.'
      }
    ],
    interviewQuestions: [
      {
        id: 'search-i1',
        title: 'Binary Search Index',
        difficulty: 'Easy',
        description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.',
        hint: 'Use two pointers (low and high) and compute mid. If nums[mid] equals target, return mid. If target is smaller, adjust high to mid-1. Else, adjust low to mid+1.',
        solution: `// Java Solution
public int search(int[] nums, int target) {
    int low = 0;
    int high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        else if (nums[mid] > target) high = mid - 1;
        else low = mid + 1;
    }
    return -1;
}`
      }
    ]
  },
  dashboard: {
    id: 'dashboard',
    name: 'Educational Dashboard',
    description: 'Track your DSA visualization completions, test your knowledge with quizzes, and prepare for tech coding interviews.',
    beginnerExplanation: 'Your personal command center for tracking what structures you have visualized, review core questions, and test your progress metrics.',
    realLifeExample: 'Dashboard analytics in learning management platforms like LeetCode or Coursera.',
    timeComplexityAvg: 'O(1) state updates',
    spaceComplexityAvg: 'O(1) persistence',
    quizzes: [],
    interviewQuestions: []
  }
};
