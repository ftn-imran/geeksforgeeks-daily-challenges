/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
  shortCycle(adj) {
    const V = adj.length;
    if (V < 3) return -1;

    let ans = Infinity;
    const dist = new Int32Array(V);
    const parent = new Int32Array(V);
    const q = new Int32Array(V);

    for (let src = 0; src < V; src++) {
      dist.fill(-1);
      parent.fill(-1);

      let head = 0;
      let tail = 0;
      dist[src] = 0;
      q[tail++] = src;

      while (head < tail) {
        const u = q[head++];
        const du = dist[u];

        if ((du << 1) + 1 >= ans) break;

        const neighbors = adj[u];
        for (let i = 0; i < neighbors.length; i++) {
          const v = neighbors[i];
          if (dist[v] === -1) {
            dist[v] = du + 1;
            parent[v] = u;
            q[tail++] = v;
          } else if (v !== parent[u]) {
            const cycleLen = du + dist[v] + 1;
            if (cycleLen < ans) {
              ans = cycleLen;
              if (ans === 3) return 3;
            }
          }
        }
      }
    }

    return ans === Infinity ? -1 : ans;
  }
}
