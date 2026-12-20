# Longest Common Substring

🔗 [Problem Link](https://www.geeksforgeeks.org/problems/longest-common-substring1452/1)
📊 Difficulty: Medium
📂 Category: DP

## 📝 Description

Given two strings **s1** and **s2** , find the length of the longest substring that appears in both strings.

 **Note: ** The comparison is case-sensitive, meaning uppercase and lowercase characters are considered different (e.g., 'A' != 'a').

 Example:

```
Input: s1 = "acbc", s2 = "abc"
Output: 2
Explanation: The longest common substring is "bc", which has a length of 2.
```

```
Input: s1 = "YZ", s2 = "yz"
Output: 0
Explanation: Comparison is case-sensitive, so 'Y' != 'y' and 'Z' != 'z'. Hence, no common substring exists.
```

```
Input: s1 = "abc", s2 = ""
Output: 0
Explanation: Since the second string is empty, no common substring exists.
```

**Constraints:**
- 0 <= s1.size(), s2.size() <= 5 * 10<sup>3</sup>
- s1 consists only of English alphabets
- s2 consists only of English alphabets

**Expected Time Complexity:** O(m * n)

**Expected Auxiliary Space:** O(n)
