# Graph is Tree or Not

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/is-it-a-tree/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given an undirected graph with **V** vertices numbered from **0** to **V - 1** and an edge list **edges[][]** , where each edge is represented as [u, v], indicating an edge between vertices u and v, check whether the graph is a tree.

Return true if the graph is a tree; otherwise, return false.

 **Note:** The input graph can have self-loops and multiple edges.

 Example:

```
Input: V = 4, edges = [[0, 1], [0, 2], [1, 2], [2, 3]]
Output: false
Explanation: The graph contains a cycle, therefore it is not a tree.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/934988/Web/Other/blobid0_1795254401.png)

```
Input: V = 4, edges = [[0, 1], [1, 2], [2, 3]]
Output: true
Explanation: Every node is connected and the graph has no cycles, so it is a tree.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/934988/Web/Other/blobid1_1795254425.png)

**Constraints:**
- 1 <= V <= 10<sup>5</sup>
- 0 <= edges.size() <= 10<sup>5</sup>
- 0 <= edges[i][j] < V
- edges[i].size() = 2

**Expected Time Complexity:** O(V + E)

**Expected Auxiliary Space:** O(V)
