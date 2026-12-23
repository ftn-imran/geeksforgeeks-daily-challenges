/**
 * @param {number[]} arr
 * @returns {number[]}
 */

class Solution {
  largestPermutation(arr) {
    const n = arr.length;
    const deque = new Array(2 * n);
    let left = n;
    let right = n + 1;
    deque[left] = arr[0];

    for (let i = 1; i < n; i++) {
      if (arr[i] >= deque[left]) {
        left--;
        deque[left] = arr[i];
      } else {
        deque[right] = arr[i];
        right++;
      }
    }

    return deque.slice(left, right);
  }
}
