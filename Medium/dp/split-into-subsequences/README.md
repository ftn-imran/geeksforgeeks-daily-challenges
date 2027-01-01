# Split into Sorted Subsequences

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/split-into-subsequences/1)
📊 Difficulty: Medium
📂 Category: DP

## 📝 Description

Given an **arr** [] of integers, partition the array into the minimum number of subsequences such that every subsequence is strictly decreasing. Return the minimum number of subsequences required.

 Example:

```
Input: arr[] = [3, 5, 1, 2]
Output: 2
Explanation: We partition the array into two strictly decreasing subsequences: [3, 1] and [5, 2].
```

```
Input: arr[] = [3, 3, 3]
Output: 3
Explanation: Since the subsequences must be strictly decreasing, no two equal elements can belong to the same subsequence. Therefore, three subsequences are required: [3], [3] and [3].
```

**Constraints:**
- 1 <= arr.size() <= 10<sup>6</sup>
- 1 <= arr[i] <= 10<sup>9</sup>

**Expected Time Complexity:** O(n log n)

**Expected Auxiliary Space:** O(n)
