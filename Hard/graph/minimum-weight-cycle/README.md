# Minimum Weight Cycle

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/minimum-weight-cycle/1)
📊 Difficulty: Hard
📂 Category: Graph

## 📝 Description

Given an undirected and weighted graph represented by an adjacency list **adj[][][]** , where adj[u] contains pairs [v, w] representing an edge between vertices **u** and **v** with weight **w** .

Find the minimum weight cycle in the graph and return its total weight.

 **Note:** The graph is guaranteed to contain at least one cycle.

 Example:

```
Input: adj[][][] = [[[1, 2], [4, 3]], [[0, 2], [2, 2], [3, 1], [4, 1]], [[1, 2], [3, 4]], [[1, 1], [2, 4]], [[1, 1], [0, 3]]]
Output: 6
Explanation:

Minimum-weighted cycle is 0 -> 1 -> 4 -> 0 with a total weight of 6(2 + 1 + 3).
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/893268/Web/Other/blobid6_1744811506.jpg)

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/893268/Web/Other/blobid7_1744811516.jpg)

```
Input: adj[][][] = [[[1, 3], [4, 1]], [[0, 3], [2, 2], [4, 2], [3, 1]], [[1, 2], [3, 3]], [[1, 1], [4, 2], [2, 3]], [[0, 1], [1, 2], [3, 2]]]
Output: 5
Explanation:

Minimum-weighted cycle is 1 -> 3 -> 4 -> 1 with a total weight of 5(1 + 2 + 2).
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/893268/Web/Other/blobid4_1744804067.jpg)

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/893268/Web/Other/blobid8_1744811585.jpg)

**Constraints:**
- 3 <= adj.size() <= 100
- 0 <= adj[i][j][0] < adj.size()
- 0 <= adj[i][j][1] <= 10<sup>3</sup>
- adj[i][j].size() = 2

**Expected Time Complexity:** O(E * (V + E) log V)

**Expected Auxiliary Space:** O(V + E)
