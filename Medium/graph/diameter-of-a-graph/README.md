# Graph Diameter

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/diameter-of-a-graph/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given an undirected connected graph with V vertices numbered from **0** to **V - 1** , represented as an adjacency list **adj[][]** , where adj[u] contains all vertices directly connected to vertex u.

Find the diameter of the graph. Diameter of a graph is the number of edges in the longest path between any two vertices in the graph.

 **Note:** The graph does not contain any cycles.

 Example:

```
Input: adj[][] = [[1, 4], [0, 3, 2], [1, 5], [1], [0], [2]]
Output: 4
Explanation: The longest path in the graph is from vertices 4 to vertices 5 (4 -> 0 -> 1 -> 2 -> 5).
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/913862/Web/Other/blobid0_1761654981.jpg)

```
Input: adj[][] = [[2, 4, 3], [3, 6], [0], [0, 1, 5], [0], [3], [1]]
Output: 4
Explanation: The longest path in the graph is from vertices 2 to vertices 6 (2 -> 0 -> 3 -> 1 -> 6).
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/913862/Web/Other/blobid1_1761654988.jpg)

**Constraints:**
- 2 <= adj.size() <= 10<sup>5</sup>
- 0 <= adj[i][j] < adj.size()

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V)
