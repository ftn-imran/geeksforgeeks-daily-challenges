/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @return {number}
 */

class Solution {
  countPaths(adj, u, v) {
    if (u === v) return 1;
    const MOD = 1000000007;
    const n = adj.length;
    const dp = new Int32Array(n).fill(-1);
    dp[v] = 1;

    const stack = new Int32Array(n);
    const idx = new Int32Array(n);
    let top = 0;
    stack[0] = u;
    dp[u] = 0;

    while (top >= 0) {
      const curr = stack[top];
      const neighbors = adj[curr];
      const i = idx[top];

      if (i < neighbors.length) {
        const next = neighbors[i];
        if (dp[next] === -1) {
          dp[next] = 0;
          top++;
          stack[top] = next;
          idx[top] = 0;
        } else {
          let ways = dp[curr] + dp[next];
          if (ways >= MOD) ways -= MOD;
          dp[curr] = ways;
          idx[top] = i + 1;
        }
      } else {
        top--;
      }
    }

    return dp[u];
  }
}
