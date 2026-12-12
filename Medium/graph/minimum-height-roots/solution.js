/**
 * @param {number[][]} adj
 * @returns {number[]}
 */

class Solution {
  minHeightRoot(adj) {
    const n = adj.length;
    if (n <= 2) {
      return n === 1 ? [0] : [0, 1];
    }
    const parent = new Int32Array(n);
    let farthestNode = 0;
    let maxDist = -1;

    function dfs(u, p, dist) {
      parent[u] = p;
      if (dist > maxDist) {
        maxDist = dist;
        farthestNode = u;
      }
      const neighbors = adj[u];
      for (let i = 0, len = neighbors.length; i < len; i++) {
        const v = neighbors[i];
        if (v !== p) {
          dfs(v, u, dist + 1);
        }
      }
    }

    dfs(0, -1, 0);
    const endA = farthestNode;
    maxDist = -1;
    dfs(endA, -1, 0);

    const path = [];
    let curr = farthestNode;
    while (curr !== -1) {
      path.push(curr);
      curr = parent[curr];
    }

    const len = path.length;
    const mid = len >> 1;
    if (len & 1) {
      return [path[mid]];
    }
    return [path[mid - 1], path[mid]];
  }
}
