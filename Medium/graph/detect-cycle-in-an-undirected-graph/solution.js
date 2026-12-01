/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
  isCycle(adj) {
    const n = adj.length;
    const visited = new Uint8Array(n);

    function hasCycle(node, parent) {
      visited[node] = 1;

      for (const next of adj[node]) {
        if (!visited[next]) {
          if (hasCycle(next, node)) return true;
        } else if (next !== parent) {
          return true;
        }
      }

      return false;
    }

    for (let i = 0; i < n; i++) {
      if (!visited[i]) {
        if (hasCycle(i, -1)) return true;
      }
    }

    return false;
  }
}
