/**
 * @param {number[][][]} adj
 * @return {number[]}
 */

class Solution {
  findMinCycle(adj) {
    const n = adj.length;
    let minCycle = Infinity;

    const dijkstra = (dist, parent, visited) => {
      let u = -1;
      let best = Infinity;

      for (let i = 0; i < n; i++) {
        if (!visited[i] && dist[i] < best) {
          best = dist[i];
          u = i;
        }
      }

      if (u === -1 || best >= minCycle) return;

      visited[u] = true;

      for (const [v, w] of adj[u]) {
        if (!visited[v]) {
          if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            parent[v] = u;
          }
        } else if (v !== parent[u] && u !== parent[v]) {
          const cycle = dist[u] + dist[v] + w;
          if (cycle < minCycle) minCycle = cycle;
        }
      }

      dijkstra(dist, parent, visited);
    };

    for (let src = 0; src < n; src++) {
      const dist = new Array(n).fill(Infinity);
      const parent = new Array(n).fill(-1);
      const visited = new Array(n).fill(false);
      dist[src] = 0;
      dijkstra(dist, parent, visited);
    }

    return minCycle;
  }
}
