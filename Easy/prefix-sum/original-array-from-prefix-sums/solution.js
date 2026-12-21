/**
 * @param {number[]} presum
 * @returns {number[]}
 */

class Solution {
  decodeArray(presum) {
    for (let i = presum.length - 1; i > 0; i--) {
      presum[i] -= presum[i - 1];
    }
    return presum;
  }
}
