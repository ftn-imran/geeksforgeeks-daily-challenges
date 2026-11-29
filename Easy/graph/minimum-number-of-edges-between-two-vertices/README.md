# Minimum Edges Between Two Vertices

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/minimum-number-of-edges-between-two-vertices/1)
📊 Difficulty: Easy
📂 Category: Graph

## 📝 Description

Given an undirected graph represented by an adjacency list **adj[][]** and two vertices **u** and **v** , find the minimum number of edges in a path from vertex u to vertex v.

If no path exists between the two vertices, return -1.

 Example:

```
Input: adj[][] = [[1], [0, 2], [1, 3], [2, 4, 5], [3, 5], [4, 3]], u = 2, v = 5
Output: 2
Explanation: The path between vertex 2 and vertex 5: 2 -> 3 -> 5, has 2 edges.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/problem_desc/Web/Other/blobid0_1761561434.webp)

```
Input: adj[][] = [[2, 3], [2], [1, 0], [0], [5], [4]], u = 1, v = 5
Output: -1
Explanation: There is no path between the two vertices.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/problem_desc/Web/Other/blobid1_1761561457.webp)

**Constraints:**
- 2 <= adj.size() <= 10<sup>5</sup>
- 0 <= adj[i][j], u, v < adj.size()
- u != v
