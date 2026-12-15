/**
 * @param {number[][]} adj
 * @param {number} x
 * @return {number}
 */

class Solution {
  nodeLevel(adj, x) {
    if (x === 0) return 0;

    const dfs = (node, parent, level) => {
      const neighbors = adj[node];
      for (let i = 0; i < neighbors.length; i++) {
        const next = neighbors[i];
        if (next === parent) continue;
        if (next === x) return level + 1;
        const res = dfs(next, node, level + 1);
        if (res !== -1) return res;
      }
      return -1;
    };

    return dfs(0, -1, 0);
  }
}
