/**
 * @param {number} n
 * @param {number[]} arr
 * @returns {number}
 */

class Solution {
  findNthTerm(n, arr) {
    const MOD = 1000000007n;
    const k = arr.length;
    if (n < k) return arr[n] % 1000000007;

    const power = (base, exp) => {
      if (exp === 0n) return 1n;
      const half = power(base, exp / 2n);
      const sq = (half * half) % MOD;
      return exp % 2n === 1n ? (sq * base) % MOD : sq;
    };

    const memo = new Array(n + 1).fill(null);
    let firstProd = 1n;
    for (let i = 0; i < k; i++) {
      memo[i] = BigInt(arr[i]) % MOD;
      firstProd = (firstProd * memo[i]) % MOD;
    }
    memo[k] = firstProd;

    const solve = (i) => {
      if (memo[i] !== null) return memo[i];
      const prev = solve(i - 1);
      const old = solve(i - 1 - k);
      const inv = power(old, MOD - 2n);
      memo[i] = (((prev * prev) % MOD) * inv) % MOD;
      return memo[i];
    };

    return Number(solve(n));
  }
}
