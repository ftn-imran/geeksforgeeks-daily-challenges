/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @returns {number}
 */

class Solution {
  minEdges(adj, u, v) {
    if (u === v) return 0;

    const visited = new Uint8Array(adj.length);
    visited[u] = 1;

    const searchWave = (currentWave, steps) => {
      if (currentWave.length === 0) return -1;

      const nextWave = [];
      for (const person of currentWave) {
        for (const friend of adj[person]) {
          if (friend === v) return steps + 1;
          if (!visited[friend]) {
            visited[friend] = 1;
            nextWave.push(friend);
          }
        }
      }

      return searchWave(nextWave, steps + 1);
    };

    return searchWave([u], 0);
  }
}
