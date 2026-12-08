# Minimum Spanning Tree

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given an undirected, weighted, and connected graph represented by an adjacency list **adj[][][]** , where adj[u] contains pairs [v, w] representing an edge between vertices **u** and **v** with weight **w** .

A Minimum Spanning Tree (MST) is a subset of edges that connects all vertices of the graph without forming any cycle and has the minimum possible total edge weight.

Find the total weight of the Minimum Spanning Tree (MST) using Prim's Algorithm.

 Example:

```
Input: adj[][][] = [[[1, 5], [2, 1]], [[0, 5], [2, 3]], [[0, 1], [1, 3]]]
Output: 4
Explanation:

The MST contains edges (0, 2) with weight 1 and (1, 2) with weight 3. The total weight is 1 + 3 = 4.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700343/Web/Other/blobid1_1744376821.jpg)

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700343/Web/Other/blobid2_1744376854.jpg)

```
Input: adj[][][] = [[[1, 5]], [[0, 5]]]
Output: 5
Explanation: Only one Spanning Tree is possible which has a weight of 5.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/700343/Web/Other/blobid3_1744376890.jpg)

**Constraints:**
- 2 <= adj.size() <= 10<sup>3</sup>
- 0 <= adj[i][j][0] < adj.size()
- 1 <= adj[i][j][1] <= 10<sup>3</sup>
- adj[i][j].size() = 2

**Expected Time Complexity:** O((V + E) log V)

**Expected Auxiliary Space:** O(V + E)
