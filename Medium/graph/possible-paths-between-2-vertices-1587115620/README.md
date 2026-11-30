# Count Paths Between Two Vertices

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/possible-paths-between-2-vertices-1587115620/1)
📊 Difficulty: Medium
📂 Category: Graph

## 📝 Description

Given a Directed Acyclic Graph (DAG) with **V** vertices numbered from **0** to **V - 1** , represented by an adjacency list **adj[][]** , where adj[i] contains all vertices reachable from vertex i through a directed edge.

You are also given two vertices **u** and **v** , count the total number of distinct paths from vertex u to vertex v. If no path exists between vertex u and vertex v, return 0.

 **Note:** Since the number of distinct paths can be very large, return modulo 10<sup>9</sup> + 7.

 Example:

```
Input: adj[][] = [[1, 2, 4], [3, 4], [4], [2], []], u = 0, v = 4
Output: 4
Explanation:

There are 4 paths from 0 to 4.
0 -> 4
0 -> 1 -> 4
0 -> 2 -> 4
0 -> 1 -> 3 -> 2 -> 4.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/701246/Web/Other/blobid0_1752143630.jpg)

```
Input: adj[][] = [[1, 3], [2, 3], [3], []], u = 0, v = 3
Output: 3
Explanation:

There are 3 paths from 0 to 3.
0 -> 3
0 -> 1 -> 3
0 -> 1 -> 2 -> 3.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/701246/Web/Other/blobid1_1752143671.jpg)

**Constraints:**
- 2 <= adj.size() <= 5 * 10<sup>4</sup>
- 0 <= adj[i][j], u, v < adj.size()
- u != v
