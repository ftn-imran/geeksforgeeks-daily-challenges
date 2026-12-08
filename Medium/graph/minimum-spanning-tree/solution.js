/**
 * @param {number[][][]} adj
 * @return {number[]}
 */

class Solution {
  primMST(adj) {
    const n = adj.length;
    const INF = 1000000000;
    const minWeight = new Int32Array(n);
    const inMST = new Uint8Array(n);
    minWeight.fill(INF);
    minWeight[0] = 0;

    function connect(u, remaining) {
      inMST[u] = 1;
      if (remaining === 1) return 0;

      const neighbors = adj[u];
      for (let j = 0, len = neighbors.length; j < len; j++) {
        const edge = neighbors[j];
        const v = edge[0];
        const w = edge[1];
        if (inMST[v] === 0 && w < minWeight[v]) {
          minWeight[v] = w;
        }
      }

      let nextNode = -1;
      let best = INF;
      for (let i = 0; i < n; i++) {
        if (inMST[i] === 0 && minWeight[i] < best) {
          best = minWeight[i];
          nextNode = i;
        }
      }

      return best + connect(nextNode, remaining - 1);
    }

    return connect(0, n);
  }
}
