# Shortest Cycle

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/shortest-cycle/1)
📊 Difficulty: Hard
📂 Category: Graph

## 📝 Description

Given an undirected graph with **V** vertices numbered from 0 to V-1, represented by a 2D adjacency list **adj[][]** , where adj[i] contains all vertices adjacent to vertex i.

Find the length of the shortest cycle in the graph. If the graph does not contain any cycle, return -1.

 **Note:** A cycle is a path that starts and ends at the same vertex without repeating any edge or vertex (except the start/end vertex). The shortest cycle is the one with the minimum number of edges.

 Example:

```
Input: adj[][] = [[5, 6], [5, 6, 4], [6, 3], [2, 4], [3, 1], [0, 1], [0, 1, 2]]
Output: 4
Explanation: Possible cycles are:
0 -> 5 -> 1 -> 6 -> 0 (length = 4)
1 -> 4 -> 3 -> 2 -> 6 -> 1 (length = 5)
The smallest one is 0 -> 5 -> 1 -> 6 -> 0, with length 4.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/913758/Web/Other/blobid0_1761649678.webp)

```
Input: adj[][] = [[5, 6], [2, 4, 5, 6], [1, 6, 3], [2, 4], [1, 3], [0, 1], [0, 1, 2]]
Output: 3
Explanation: Possible cycles include:
1 -> 2 -> 6 -> 1 (length = 3)
1 -> 2 -> 3 -> 4 -> 1 (length = 4)
0 -> 5 -> 1 -> 6 -> 0 (length = 4)
The smallest one is 1 -> 2 -> 6 -> 1, with length 3.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/913758/Web/Other/blobid1_1761649696.webp)

**Constraints:**
- 1 <= adj.size() <= 10<sup>3</sup>
- 0 <= adj[i][j] < adj.size()
- The graph does not contain self-loops or parallel edges.

**Expected Time Complexity:** O(V * (V + E))

**Expected Auxiliary Space:** O(V)
