/**
 * @param {number} V
 * @param {number[][]} edges
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @returns {number}
 */
class Solution {
  findCheapestCost(V, edges, src, dst, k) {
    let dist = new Array(V).fill(Infinity);
    dist[src] = 0;

    for (let i = 0; i <= k; i++) {
      let next = dist.slice();
      let changed = false;

      for (let j = 0; j < edges.length; j++) {
        const u = edges[j][0];
        const v = edges[j][1];
        const w = edges[j][2];

        if (dist[u] !== Infinity && dist[u] + w < next[v]) {
          next[v] = dist[u] + w;
          changed = true;
        }
      }

      dist = next;
      if (!changed) break;
    }

    return dist[dst] === Infinity ? -1 : dist[dst];
  }
}
