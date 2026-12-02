# Bipartite Graph

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/bipartite-graph/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given an undirected graph represented by an adjacency list **adj[][]** , check whether the graph is bipartite or not.

A bipartite graph ** ** is a graph whose vertices can be colored using two colors such that no two adjacent vertices have the same color. Equivalently, the vertices can be divided into two disjoint sets such that:

- Every edge connects a vertex from one set to a vertex in the other set.

- No edge connects two vertices within the same set.

 Example:

```
Input: adj[][] = [[1], [0, 2], [1]]
Output: true
Explanation: The vertices can be colored using two colors such that every pair of adjacent vertices has different colors.
```

![Problem Image](https://media.geeksforgeeks.org/wp-content/uploads/20240926114602/Bipartite-Graph.webp)

```
Input: adj[][] = [[3, 2], [2], [0, 1, 3], [0, 2]]
Output: false
Explanation: The vertices form a triangle, so it is not possible to color them using two colors without two adjacent vertices having the same color.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700410/Web/Other/blobid0_1735020917.webp)

**Constraints:**
- 2 <= adj.size() <= 5 * 10<sup>4</sup>
- 0 <= adj[i][j] < adj.size()

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V)
