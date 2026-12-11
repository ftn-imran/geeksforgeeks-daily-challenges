/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
  diameter(adj) {
    let ans = 0;

    const dfs = (u, parent) => {
      let max1 = 0;
      let max2 = 0;
      const neighbors = adj[u];

      for (let i = 0; i < neighbors.length; i++) {
        const v = neighbors[i];
        if (v === parent) continue;
        const depth = dfs(v, u) + 1;
        if (depth > max1) {
          max2 = max1;
          max1 = depth;
        } else if (depth > max2) {
          max2 = depth;
        }
      }

      if (max1 + max2 > ans) ans = max1 + max2;
      return max1;
    };

    dfs(0, -1);
    return ans;
  }
}
