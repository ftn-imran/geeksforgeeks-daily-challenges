# Directed Graph Cycle

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given a directed graph with **V** vertices, numbered from 0 to V - 1, represented by an adjacency list **adj[][]** , where adj[u] contains all vertices reachable from vertex u through a directed edge, check whether the graph contains a cycle.

Return true if cycle exists, otherwise; return false.

 **Note:** The graph may have multiple connected components. Self-loops are allowed, but repeated edges are not allowed.

 Example:

```
Input: adj[][] = [[1], [2], [0, 3], []]
Output: true
Explanation: The diagram clearly shows a cycle 0 -> 1 -> 2 -> 0.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700218/Web/Other/blobid0_1761112751.jpg)

```
Input: adj[][] = [[1, 2], [2], [3], []]
Output: false
Explanation: The graph does not contain any cycle.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700218/Web/Other/blobid1_1761112778.jpg)

**Constraints:**
- 1 <= V <= 10<sup>5</sup>
- 0 <= E <= 10<sup>5</sup>
- 0 <= edges[i][0], edges[i][1] < V

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V)
