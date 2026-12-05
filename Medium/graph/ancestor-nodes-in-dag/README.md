# Ancestor Nodes in DAG

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/ancestor-nodes-in-dag/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given a Directed Acyclic Graph (DAG) with **V** vertices numbered from **0** to **V - 1** , represented as an adjacency list **adj[][]** , where adj[u] contains all vertices directly reachable from vertex u.

Return a 2D array containing all ancestors of each vertex, sorted in ascending order.

A vertex u is considered an ancestor of vertex v if there exists a directed path from u to v in the graph.

 Example:

```
Input: adj[][] = [[4], [2], [], [], [1, 3]]
Output: [[], [0, 4], [0, 1, 4], [0, 4], [0]]
Explanation:
There is no ancestor of 0.
Ancestors of 1 are 0, 4.
Ancestors of 2 are 0, 1, 4.
Ancestors of 3 are 0, 4.
Ancestors of 4 is 0.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/913724/Web/Other/blobid0_1761798400.jpg)

```
Input: adj[][] = [[1, 2], [2], [3], []]
Output: [[], [0], [0, 1], [0, 1, 2]]
Explanation:
There is no ancestor of 0.
Ancestors of 1 is 0.
Ancestors of 2 are 0, 1.
Ancestors of 3 are 0, 1, 2.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/913724/Web/Other/blobid0_1761801721.jpg)

**Constraints:**
- 1 <= adj.size() <= 10<sup>3</sup>
- 0 <= adj[i][j] < adj.size()

**Expected Time Complexity:** O(V * (V + E))

**Expected Auxiliary Space:** O(V<sup>2</sup>)
