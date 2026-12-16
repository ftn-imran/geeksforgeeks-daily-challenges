/**
 * @param {number[][]} adj
 * @return {number}
 */

class Solution {
  isEulerCircuit(adj) {
    const n = adj.length;
    let odd = 0;
    let start = -1;

    for (let i = 0; i < n; i++) {
      const roads = adj[i].length;
      if (roads > 0) {
        if (start === -1) start = i;
        if (roads % 2 !== 0) odd++;
      }
    }

    if (odd !== 0 && odd !== 2) return 0;
    if (start === -1) return 2;

    const visited = new Uint8Array(n);

    const walk = (city) => {
      visited[city] = 1;
      const neighbors = adj[city];
      for (let i = 0; i < neighbors.length; i++) {
        const next = neighbors[i];
        if (visited[next] === 0) {
          walk(next);
        }
      }
    };

    walk(start);

    for (let i = 0; i < n; i++) {
      if (adj[i].length > 0 && visited[i] === 0) return 0;
    }

    return odd === 0 ? 2 : 1;
  }
}
