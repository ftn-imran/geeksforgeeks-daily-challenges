# Undirected Graph Cycle

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given an undirected graph with **V** vertices numbered from **0** to **V - 1** , represented by an adjacency list **adj[][]** , where adj[u] contains all vertices adjacent to vertex u, find if the graph contains a cycle.

Return true if the graph contains a cycle; otherwise, return false.

 **Note:** The graph may consist of multiple connected components.

 Example:

```
Input: adj[][] = [[1, 2], [0, 2], [0, 1, 3], [2]]
Output: true
Explanation:

1 -> 2 -> 0 -> 1 is a cycle.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/891735/Web/Other/blobid1_1743510240.jpg)

```
Input: adj[][] = [[1], [0, 2], [1, 3], [2]]
Output: false
Explanation:

No cycle in the graph.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/891735/Web/Other/blobid2_1743510254.jpg)

**Constraints:**
- 2 <= adj.size() <= 5 * 10<sup>4</sup>
- 0 <= adj[i][j] < adj.size()

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V)
