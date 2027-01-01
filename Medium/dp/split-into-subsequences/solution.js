/**
 * @param {number[]} arr
 * @returns {number}
 */

class Solution {
  minDecreasingSub(arr) {
    const tops = new Int32Array(arr.length);
    let stacks = 0;

    const findStack = (left, right, card) => {
      if (left === right) {
        return left;
      }

      const mid = (left + right) >>> 1;

      if (tops[mid] > card) {
        return findStack(left, mid, card);
      }

      return findStack(mid + 1, right, card);
    };

    for (let i = 0; i < arr.length; i++) {
      const card = arr[i];

      if (stacks === 0 || card >= tops[stacks - 1]) {
        tops[stacks++] = card;
      } else {
        const pos = findStack(0, stacks - 1, card);
        tops[pos] = card;
      }
    }

    return stacks;
  }
}
