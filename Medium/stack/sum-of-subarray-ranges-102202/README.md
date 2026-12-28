# Sum of Subarray Ranges

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/sum-of-subarray-ranges--102202/1)
📊 Difficulty: Medium
📂 Category: Stack

## 📝 Description

Given an integer array **arr[]** , find the sum of the ranges of all possible non-empty subarrays.

 The range of a subarray is defined as the difference between its maximum and minimum elements (i.e., maximum - minimum).

 **Note: ** The sum of all subarray ranges is guaranteed to fit in a 32-bit signed integer.

 Example:

```
Input: arr[] = [1, 2, 3]
Output: 4
Explanation: All possible non-empty subarrays and their corresponding ranges are:
[1] -> 1 - 1 = 0[2] -> 2 - 2 = 0[3] -> 3 - 3 = 0[1, 2] -> 2 - 1 = 1[2, 3] -> 3 - 2 = 1[1, 2, 3] -> 3 - 1 = 2
Therefore, the sum of all subarray ranges is 0 + 0 + 0 + 1 + 1 + 2 = 4.
```

```
Input: arr[] = [-32, 0, -2, 72]
Output: 318
Explanation: All possible non-empty subarrays and their corresponding ranges are:
[-32] -> -32 - (-32) = 0[0] -> 0 - 0 = 0
[-2] -> -2 - (-2) = 0
[72] -> 72 - 72 = 0
[-32, 0] -> 0 - (-32) = 32
[0, -2] -> 0 - (-2) = 2
[-2, 72] -> 72 - (-2) = 74
[-32, 0, -2] -> 0 - (-32) = 32
[0, -2, 72] -> 72 - (-2) = 74
[-32, 0, -2, 72] -> 72 - (-32) = 104
Therefore, the sum of all subarray ranges is 0 + 0 + 0 + 0 + 32 + 2 + 74 + 32 + 74 + 104 = 318.
```

**Constraints:**
- 1 <= arr.size() <= 10<sup>5</sup>
- -10<sup>3</sup> <= arr[i] <= 10<sup>3</sup>

**Expected Time Complexity:** O(n)

**Expected Auxiliary Space:** O(n)
