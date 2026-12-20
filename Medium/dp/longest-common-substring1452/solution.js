/**
 * @param {string} s1
 * @param {string} s2
 * @returns {number}
 */

class Solution {
  longCommSubstr(s1, s2) {
    const n = s1.length;
    const m = s2.length;
    if (n === 0 || m === 0) return 0;

    const memo = new Int16Array(n * m).fill(-1);
    let maxLen = 0;

    const solve = (i, j) => {
      if (i < 0 || j < 0) return 0;
      if (s1.charCodeAt(i) !== s2.charCodeAt(j)) return 0;
      const idx = i * m + j;
      if (memo[idx] !== -1) return memo[idx];
      const res = 1 + solve(i - 1, j - 1);
      memo[idx] = res;
      return res;
    };

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        if (s1.charCodeAt(i) === s2.charCodeAt(j)) {
          const len = solve(i, j);
          if (len > maxLen) maxLen = len;
        }
      }
    }

    return maxLen;
  }
}
