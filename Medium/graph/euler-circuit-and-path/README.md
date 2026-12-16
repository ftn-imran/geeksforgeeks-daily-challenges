# Euler Circuit and Path

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/euler-circuit-and-path/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

An Eulerian Path is a path in a graph that visits every edge exactly once. An Eulerian Circuit is an Eulerian Path that starts and ends at the same vertex.

Given an undirected graph represented by an adjacency list **adj[][]** , where adj[i] contains all vertices connected to vertex i by an edge, determine whether the graph contains an Eulerian Path or an Eulerian Circuit.

- Return 2 if the graph contains an Eulerian Circuit.

- Return 1 if the graph contains an Eulerian Path but not an Eulerian Circuit.

- Return 0 if the graph contains neither.

 Example:

```
Input: adj[][] = [[1, 2], [0, 2], [0, 1]]
Output: 2
Explanation: Following is an eulerian circuit in the mentioned graph: 1 -> 2 -> 0 -> 1
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700537/Web/Other/blobid0_1745469108.jpg)

```
Input: adj[][] = [[1, 2], [0], [0]]
Output: 1
Explanation: Following is an eulerian path in the mentioned graph: 1 -> 0 -> 2
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700537/Web/Other/blobid4_1745469310.jpg)

**Constraints:**
- 1 <= V, E <= 10<sup>4
- </sup>0 <= adj[i][j] <= V-1<sup>
- </sup>

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V)
