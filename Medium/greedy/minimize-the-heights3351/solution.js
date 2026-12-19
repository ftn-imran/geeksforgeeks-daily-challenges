/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
  getMinDiff(arr, k) {
    const n = arr.length;
    if (n <= 1) return 0;
    const a = new Int32Array(arr);
    a.sort();
    let ans = a[n - 1] - a[0];
    const smallest = a[0] + k;
    const largest = a[n - 1] - k;
    for (let i = 1; i < n; i++) {
      const low = a[i] - k;
      if (low < 0) continue;
      const high = a[i - 1] + k;
      const minH = smallest < low ? smallest : low;
      const maxH = largest > high ? largest : high;
      const diff = maxH - minH;
      if (diff < ans) ans = diff;
    }
    return ans;
  }
}
