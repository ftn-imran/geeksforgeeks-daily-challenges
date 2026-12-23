# Largest Permutation with Corner Insertions

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/lexicographically-largest-permutation/1)
📊 Difficulty: Easy
📂 Category: Greedy

## 📝 Description

Given an array **arr[]** of positive integers, construct a result array with the lexicographically largest possible permutation and the following conditions.

- Result array is initially empty.

- Process the elements of arr[] from left to right.

- For each processed element of arr[], insert it either at the beginning or at the end of the result array.

 Example:

```
Input: arr[] = [3, 1, 2, 4]
Output: [4, 3, 1, 2]
Explanation: Insert 3 into the empty array. Append 1 and 2 at the end, then insert 4 at the beginning to obtain the lexicographically largest permutation.
```

```
Input: arr[] = [2, 5, 1, 7, 3]
Output: [7, 5, 2, 1, 3]
Explanation: Insert 2 at the beginning, followed by 5 and 7 at the beginning. Append 1 and 3 at the end to obtain the lexicographically largest permutation.
```

```
Input: arr[] = [1, 2, 3, 4]
Output: [4, 3, 2, 1]
Explanation: Insert each element at the beginning to obtain the lexicographically largest permutation.
```

**Constraints:**
- 1 <= arr.size() <= 10<sup>5</sup>
- 1 <= arr[i] <= 10<sup>9</sup>

**Expected Time Complexity:** O(n)

**Expected Auxiliary Space:** O(n)
