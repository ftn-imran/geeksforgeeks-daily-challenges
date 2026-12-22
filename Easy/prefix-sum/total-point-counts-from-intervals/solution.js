/**
 * @param {number} n
 * @param {number[][]} intervals
 * @returns {number[]}
 */

class Solution {
  pointCounts(n, intervals) {
    const diff = new Array(n).fill(0);

    for (let i = 0; i < intervals.length; i++) {
      const interval = intervals[i];
      const l = interval[0];
      const r = interval[1];
      const count = interval[2];

      diff[l] += count;
      if (r + 1 < n) {
        diff[r + 1] -= count;
      }
    }

    for (let i = 1; i < n; i++) {
      diff[i] += diff[i - 1];
    }

    return diff;
  }
}
