# Level of Node

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/level-of-nodes-1587115620/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given an undirected acyclic graph with **V** vertices numbered from **0** to **V - 1** , represented by an adjacency list **adj[][]** , and an integer **x** , find the level of vertex x.

The level of a vertex is the minimum number of edges required to reach it from vertex **0** .

Return -1 if vertex x is not reachable from vertex 0.

 Example:

```
Input: adj[][] = [[1, 2], [0, 3], [0, 4], [1], [2]], x = 4
Output: 2
Explanation: The path from vertex 0 to vertex 4 is 0 -> 2 -> 4, which contains 2 edges. Therefore, the level of vertex 4 is 2.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/933431/Web/Other/blobid1_1788439922.webp)

```
Input: adj[][] = [[1, 2], [0, 3], [0, 5], [1], [6], [2], [4]], x = 4
Output: -1
Explanation: Vertex 4 is not connected to vertex 0. Therefore, vertex 4 cannot be reached from vertex 0, so the answer is -1.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/933431/Web/Other/blobid0_1788439922.webp)

**Constraints:**
- 1 <= adj.size() <= 10<sup>5</sup>
- 0 <= adj[i][j], x < adj.size()
- The graph does not contain multiple edges.

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V)
