# Longest Cycle in Special Graph

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/length-of-longest-cycle-in-a-graph/1)
📊 Difficulty: Hard
📂 Category: Graph

## 📝 Description

Given a directed special graph where each vertex has at most one outgoing edge, find the length of the longest cycle in the graph. The graph is given as adjacency list **adj[][]** .

Return -1 if the graph contains no cycle.

 Example:

```
Input: adj[][] = [[5], [0], [4], [1], [6], [6], [3]]
Output: 5
Explanation: The longest cycle in the graph is: 0 -> 5 -> 6 -> 3 -> 1 -> 0.The cycle contains 5 distinct vertices, so its length is 5.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/problem_desc/Web/Other/blobid0_1761654225.webp)

```
Input: adj[][] = [[1], [2], [3], [0], [1], [4], [2], [6]]
Output: 4
Explanation: The longest cycle in the graph is: 0 -> 1 -> 2 -> 3 -> 0. Therefore, the longest cycle has length 4.
```

![Problem Image](https://media.geeksforgeeks.org/img-practice/prod/addEditProblem/problem_desc/Web/Other/blobid1_1761654282.webp)

**Constraints:**
- 1 <= adj.size() <= 10<sup>4</sup>
- 0 <= adj[i][j] < adj.size()
- Each vertex has at most one outgoing edge.

**Expected Time Complexity:** O(V)

**Expected Auxiliary Space:** O(V)
