/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
  isBipartite(adj) {
    const n = adj.length;
    const team = new Int8Array(n);
    const queue = new Int32Array(n);
    let front = 0;
    let back = 0;

    for (let i = 0; i < n; i++) {
      if (team[i] !== 0) continue;

      team[i] = 1;
      queue[back++] = i;

      while (front < back) {
        const u = queue[front++];
        const opposite = -team[u];
        const friends = adj[u];

        for (let j = 0; j < friends.length; j++) {
          const v = friends[j];
          if (team[v] === 0) {
            team[v] = opposite;
            queue[back++] = v;
          } else if (team[v] === team[u]) {
            return false;
          }
        }
      }
    }

    return true;
  }
}
