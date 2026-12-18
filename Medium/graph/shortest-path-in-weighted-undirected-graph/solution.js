class Solution {
  shortestPath(adj, src, dest) {
    const n = adj.length;
    const dist = new Array(n + 1).fill(Infinity);
    dist[dest] = 0;

    const heap = [[0, dest]];

    const push = (d, u) => {
      heap.push([d, u]);
      let i = heap.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heap[p][0] <= heap[i][0]) break;
        [heap[p], heap[i]] = [heap[i], heap[p]];
        i = p;
      }
    };

    const pop = () => {
      const top = heap[0];
      const last = heap.pop();
      if (heap.length > 0) {
        heap[0] = last;
        let i = 0;
        const len = heap.length;
        while (true) {
          let l = (i << 1) + 1;
          let r = l + 1;
          let s = i;
          if (l < len && heap[l][0] < heap[s][0]) s = l;
          if (r < len && heap[r][0] < heap[s][0]) s = r;
          if (s === i) break;
          [heap[i], heap[s]] = [heap[s], heap[i]];
          i = s;
        }
      }
      return top;
    };

    while (heap.length > 0) {
      const [d, u] = pop();
      if (d > dist[u]) continue;
      if (u === src) break;
      for (const [v, w] of adj[u - 1]) {
        if (d + w < dist[v]) {
          dist[v] = d + w;
          push(dist[v], v);
        }
      }
    }

    if (dist[src] === Infinity) return [-1];

    const path = [];
    const buildPath = (u) => {
      path.push(u);
      if (u === dest) return;
      let bestNext = Infinity;
      for (const [v, w] of adj[u - 1]) {
        if (w + dist[v] === dist[u] && v < bestNext) {
          bestNext = v;
        }
      }
      buildPath(bestNext);
    };

    buildPath(src);
    return path;
  }
}
