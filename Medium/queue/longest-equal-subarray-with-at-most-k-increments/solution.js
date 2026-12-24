/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */

class Solution {
  longestEqualK(arr, k) {
    const n = arr.length;
    const dq = new Int32Array(n);
    let head = 0;
    let tail = 0;
    let left = 0;
    let sum = 0;

    for (let right = 0; right < n; right++) {
      const val = arr[right];
      sum += val;

      while (head < tail && arr[dq[tail - 1]] <= val) {
        tail--;
      }
      dq[tail++] = right;

      if (arr[dq[head]] * (right - left + 1) - sum > k) {
        sum -= arr[left];
        if (dq[head] === left) {
          head++;
        }
        left++;
      }
    }

    return n - left;
  }
}
