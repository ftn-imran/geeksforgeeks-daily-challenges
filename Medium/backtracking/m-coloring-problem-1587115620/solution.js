class Solution {
  graphColoring(adj, m) {
    const n = adj.length;

    for (let u = 0; u < n; u++) {
      for (let i = 0; i < adj[u].length; i++) {
        if (adj[u][i] === u) return false;
      }
    }

    if (m >= n) return true;

    const order = Array.from({ length: n }, (_, i) => i);
    order.sort((a, b) => adj[b].length - adj[a].length);

    const pos = new Int32Array(n);
    for (let i = 0; i < n; i++) {
      pos[order[i]] = i;
    }

    const prevNeighbors = Array.from({ length: n }, () => []);
    for (let idx = 0; idx < n; idx++) {
      const u = order[idx];
      const neighbors = adj[u];
      for (let i = 0; i < neighbors.length; i++) {
        const prevIdx = pos[neighbors[i]];
        if (prevIdx < idx) {
          prevNeighbors[idx].push(prevIdx);
        }
      }
    }

    const colors = new Int32Array(n);

    const solve = (idx, maxColor) => {
      if (idx === n) return true;

      let forbidden = 0;
      const prev = prevNeighbors[idx];
      for (let i = 0; i < prev.length; i++) {
        forbidden |= 1 << colors[prev[i]];
      }

      const limit = maxColor < m ? maxColor + 1 : m;
      for (let c = 1; c <= limit; c++) {
        if ((forbidden & (1 << c)) === 0) {
          colors[idx] = c;
          if (solve(idx + 1, c > maxColor ? c : maxColor)) {
            return true;
          }
        }
      }

      return false;
    };

    return solve(0, 0);
  }
}
