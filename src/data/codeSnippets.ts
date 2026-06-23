export interface CodeLanguageSnippet {
  python: string;
  java: string;
  cpp: string;
  javascript: string;
}

export const codeSnippetsData: Record<string, Record<string, CodeLanguageSnippet>> = {
  arrays: {
    insert: {
      python: `def insert(arr, val, idx):
    # Shift elements to the right
    arr.append(None)
    for i in range(len(arr) - 1, idx, -1):
        arr[i] = arr[i - 1]
    arr[idx] = val
    return arr`,
      java: `public void insert(int[] arr, int size, int val, int idx) {
    // Shift elements right
    for (int i = size - 1; i > idx; i--) {
        arr[i] = arr[i - 1];
    }
    arr[idx] = val;
}`,
      cpp: `void insert(int arr[], int size, int val, int idx) {
    // Shift elements right
    for (int i = size - 1; i > idx; i--) {
        arr[i] = arr[i - 1];
    }
    arr[idx] = val;
}`,
      javascript: `function insert(arr, val, idx) {
    arr.splice(idx, 0, val);
    return arr;
}`
    },
    delete: {
      python: `def delete(arr, idx):
    # Shift elements to the left
    for i in range(idx, len(arr) - 1):
        arr[i] = arr[i + 1]
    arr.pop()
    return arr`,
      java: `public void delete(int[] arr, int size, int idx) {
    // Shift elements left
    for (int i = idx; i < size - 1; i++) {
        arr[i] = arr[i + 1];
    }
}`,
      cpp: `void remove(int arr[], int size, int idx) {
    // Shift elements left
    for (int i = idx; i < size - 1; i++) {
        arr[i] = arr[i + 1];
    }
}`,
      javascript: `function remove(arr, idx) {
    arr.splice(idx, 1);
    return arr;
}`
    },
    search: {
      python: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
      java: `public int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}`,
      cpp: `int linearSearch(int arr[], int size, int target) {
    for (int i = 0; i < size; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}`,
      javascript: `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;
    }
    return -1;
}`
    }
  },
  'linked-lists': {
    insert: {
      python: `def insert_at_head(head, val):
    new_node = Node(val)
    new_node.next = head
    return new_node`,
      java: `public Node insertAtHead(Node head, int val) {
    Node newNode = new Node(val);
    newNode.next = head;
    return newNode;
}`,
      cpp: `Node* insertAtHead(Node* head, int val) {
    Node* newNode = new Node(val);
    newNode->next = head;
    return newNode;
}`,
      javascript: `function insertAtHead(head, val) {
    const newNode = { val, next: head };
    return newNode;
}`
    },
    delete: {
      python: `def delete_node(head, key):
    curr = head
    if curr and curr.val == key:
        return curr.next
    prev = None
    while curr and curr.val != key:
        prev = curr
        curr = curr.next
    if curr:
        prev.next = curr.next
    return head`,
      java: `public Node deleteNode(Node head, int key) {
    Node curr = head, prev = null;
    if (curr != null && curr.val == key) return head.next;
    while (curr != null && curr.val != key) {
        prev = curr;
        curr = curr.next;
    }
    if (curr != null) prev.next = curr.next;
    return head;
}`,
      cpp: `Node* deleteNode(Node* head, int key) {
    Node* curr = head;
    Node* prev = nullptr;
    if (curr && curr->val == key) return head->next;
    while (curr && curr->val != key) {
        prev = curr;
        curr = curr->next;
    }
    if (curr) prev->next = curr->next;
    return head;
}`,
      javascript: `function deleteNode(head, key) {
    if (!head) return null;
    if (head.val === key) return head.next;
    let curr = head;
    while (curr.next && curr.next.val !== key) {
        curr = curr.next;
    }
    if (curr.next) curr.next = curr.next.next;
    return head;
}`
    }
  },
  stack: {
    push: {
      python: `def push(stack, val):
    stack.append(val)
    # LIFO: top pointer incremented`,
      java: `public void push(int val) {
    if (top == max - 1) throw new StackOverflow();
    stack[++top] = val;
}`,
      cpp: `void push(int val) {
    if (top >= size - 1) return; // Overflow
    arr[++top] = val;
}`,
      javascript: `function push(stack, val) {
    stack.push(val);
}`
    },
    pop: {
      python: `def pop(stack):
    if len(stack) == 0:
        raise IndexError("pop from empty stack")
    return stack.pop()`,
      java: `public int pop() {
    if (top == -1) throw new StackUnderflow();
    return stack[top--];
}`,
      cpp: `int pop() {
        if (top < 0) return -1; // Underflow
        return arr[top--];
}`,
      javascript: `function pop(stack) {
    return stack.pop();
}`
    }
  },
  queue: {
    enqueue: {
      python: `def enqueue(queue, val):
    queue.append(val)
    # FIFO: rear pointer incremented`,
      java: `public void enqueue(int val) {
    if (size == capacity) return; // Full
    rear = (rear + 1) % capacity;
    arr[rear] = val;
    size++;
}`,
      cpp: `void enqueue(int val) {
    if (isFull()) return;
    rear = (rear + 1) % capacity;
    arr[rear] = val;
    count++;
}`,
      javascript: `function enqueue(queue, val) {
    queue.push(val);
}`
    },
    dequeue: {
      python: `def dequeue(queue):
    if len(queue) == 0:
        return None
    return queue.pop(0)`,
      java: `public int dequeue() {
    if (size == 0) return -1; // Empty
    int val = arr[front];
    front = (front + 1) % capacity;
    size--;
    return val;
}`,
      cpp: `int dequeue() {
    if (isEmpty()) return -1;
    int val = arr[front];
    front = (front + 1) % capacity;
    count--;
    return val;
}`,
      javascript: `function dequeue(queue) {
    return queue.shift();
}`
    }
  },
  trees: {
    insert: {
      python: `def insert(root, val):
    if root is None:
        return Node(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root`,
      java: `public TreeNode insert(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    if (val < root.val) root.left = insert(root.left, val);
    else root.right = insert(root.right, val);
    return root;
}`,
      cpp: `TreeNode* insert(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    if (val < root->val) root->left = insert(root->left, val);
    else root->right = insert(root->right, val);
    return root;
}`,
      javascript: `function insert(root, val) {
    if (!root) return { val, left: null, right: null };
    if (val < root.val) root.left = insert(root.left, val);
    else root.right = insert(root.right, val);
    return root;
}`
    }
  },
  graphs: {
    bfs: {
      python: `def bfs(graph, start):
    visited = set([start])
    queue = [start]
    while queue:
        node = queue.pop(0)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)`,
      java: `public void bfs(int start, List<List<Integer>> adj) {
    boolean[] visited = new boolean[adj.size()];
    Queue<Integer> q = new LinkedList<>();
    visited[start] = true;
    q.add(start);
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int v : adj.get(u)) {
            if (!visited[v]) {
                visited[v] = true;
                q.add(v);
            }
        }
    }
}`,
      cpp: `void bfs(int start, vector<vector<int>>& adj) {
    vector<bool> visited(adj.size(), false);
    queue<int> q;
    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }
}`,
      javascript: `function bfs(graph, start) {
    const visited = new Set([start]);
    const queue = [start];
    while (queue.length > 0) {
        const u = queue.shift();
        for (let v of graph[u]) {
            if (!visited.has(v)) {
                visited.add(v);
                queue.push(v);
            }
        }
    }
}`
    }
  },
  'hash-tables': {
    insert: {
      python: `def insert(self, key, val):
    idx = self.hash_func(key)
    # Chaining collision handling
    for kv in self.table[idx]:
        if kv[0] == key:
            kv[1] = val
            return
    self.table[idx].append([key, val])`,
      java: `public void put(K key, V val) {
    int idx = getHash(key);
    for (Entry<K, V> entry : table[idx]) {
        if (entry.key.equals(key)) {
            entry.val = val;
            return;
        }
    }
    table[idx].add(new Entry<>(key, val));
}`,
      cpp: `void insert(int key, int val) {
    int idx = hashFunc(key);
    for (auto& entry : table[idx]) {
        if (entry.first == key) {
            entry.second = val;
            return;
        }
    }
    table[idx].push_back({key, val});
}`,
      javascript: `function put(key, val) {
    const idx = hash(key);
    let bucket = table[idx];
    for (let kv of bucket) {
        if (kv.key === key) {
            kv.val = val;
            return;
        }
    }
    bucket.push({ key, val });
}`
    }
  },
  advanced: {
    insert: {
      python: `def union(parent, rank, u, v):
    root_u = find(parent, u)
    root_v = find(parent, v)
    if root_u != root_v:
        if rank[root_u] > rank[root_v]:
            parent[root_v] = root_u
        elif rank[root_u] < rank[root_v]:
            parent[root_u] = root_v
        else:
            parent[root_v] = root_u
            rank[root_u] += 1`,
      java: `public void union(int u, int v) {
    int ru = find(u), rv = find(v);
    if (ru != rv) {
        if (rank[ru] > rank[rv]) parent[rv] = ru;
        else if (rank[ru] < rank[rv]) parent[ru] = rv;
        else { parent[rv] = ru; rank[ru]++; }
    }
}`,
      cpp: `void unionSets(int u, int v) {
    int ru = find(u), rv = find(v);
    if (ru != rv) {
        if (rank[ru] > rank[rv]) parent[rv] = ru;
        else if (rank[ru] < rank[rv]) parent[ru] = rv;
        else { parent[rv] = ru; rank[ru]++; }
    }
}`,
      javascript: `function union(u, v) {
    let ru = find(u), rv = find(v);
    if (ru !== rv) {
        if (rank[ru] > rank[rv]) parent[rv] = ru;
        else if (rank[ru] < rank[rv]) parent[ru] = rv;
        else { parent[rv] = ru; rank[ru]++; }
    }
}`
    }
  },
  sorting: {
    sort: {
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr`,
      java: `public void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j+1]) {
                int temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}`,
      cpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j+1]) {
                swap(arr[j], arr[j+1]);
            }
        }
    }
}`,
      javascript: `function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j+1]) {
                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
    return arr;
}`
    }
  },
  searching: {
    search: {
      python: `def binary_search(arr, val):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == val:
            return mid
        elif arr[mid] < val:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
      java: `public int binarySearch(int[] arr, int val) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == val) return mid;
        if (arr[mid] < val) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      cpp: `int binarySearch(const vector<int>& arr, int val) {
    int low = 0, high = arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == val) return mid;
        if (arr[mid] < val) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      javascript: `function binarySearch(arr, val) {
    let low = 0, high = arr.length - 1;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (arr[mid] === val) return mid;
        if (arr[mid] < val) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`
    }
  }
};
