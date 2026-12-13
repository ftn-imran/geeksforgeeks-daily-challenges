/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
  longestCycle(adj) {
    const n = adj.length;
    const state = new Uint8Array(n);
    const depth = new Int32Array(n);
    let maxLen = -1;

    const dfs = (u, d) => {
      state[u] = 1;
      depth[u] = d;
      if (adj[u].length > 0) {
        const v = adj[u][0];
        if (state[v] === 0) {
          dfs(v, d + 1);
        } else if (state[v] === 1) {
          const len = d - depth[v] + 1;
          if (len > maxLen) maxLen = len;
        }
      }
      state[u] = 2;
    };

    for (let i = 0; i < n; i++) {
      if (state[i] === 0) {
        dfs(i, 0);
      }
    }

    return maxLen;
  }
}
