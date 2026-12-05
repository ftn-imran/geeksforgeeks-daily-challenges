/**
 * @param {number[][]} adj
 * @returns {number[][]}
 */

class Solution {
  findAncestors(adj) {
    const V = adj.length;
    const res = Array.from({ length: V }, () => []);

    const dfs = (src, u) => {
      const neighbors = adj[u];
      for (let i = 0; i < neighbors.length; i++) {
        const v = neighbors[i];
        const list = res[v];
        if (list[list.length - 1] !== src) {
          list.push(src);
          dfs(src, v);
        }
      }
    };

    for (let src = 0; src < V; src++) {
      dfs(src, src);
    }

    return res;
  }
}
