# Count Strongly Connected Components

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given a directed graph with **V** vertices labeled from **0** to **V - 1** , represented by an adjacency list **adj[][]** , find the number of strongly connected components (SCCs) in the graph.

A strongly connected component is a maximal set of vertices in which every vertex is reachable from every other vertex in the same set.

 Example:

```
Input: adj[][] = [[1], [2], [0, 3], [4], [3, 5], []]
Output: 3
Explanation: The strongly connected components are: {0, 1, 2}, {3, 4} and {5}. Therefore, the total number of SCCs is 3.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/933448/Web/Other/blobid1_1788521575.png)

```
Input: adj[][] = [[1], [2], [0]]
Output: 1
Explanation: All of the nodes are connected to each other. So, there's only one SCC.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/933448/Web/Other/blobid2_1788521621.jpg)

**Constraints:**
- 1 <= adj.size() <= 10<sup>5</sup>
- 0 <= adj[i][j] < adj.size()

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V + E)
