/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
  isCyclic(adj) {
    const v = adj.length;
    const state = new Uint8Array(v);

    const hasCycle = (node) => {
      state[node] = 1;
      const neighbors = adj[node];

      for (let i = 0; i < neighbors.length; i++) {
        const next = neighbors[i];
        if (state[next] === 1) {
          return true;
        }
        if (state[next] === 0 && hasCycle(next)) {
          return true;
        }
      }

      state[node] = 2;
      return false;
    };

    for (let i = 0; i < v; i++) {
      if (state[i] === 0 && hasCycle(i)) {
        return true;
      }
    }

    return false;
  }
}
