class Solution {
  countSCC(adj) {
    const V = adj.length;
    const disc = new Int32Array(V);
    const low = new Int32Array(V);
    const onStack = new Uint8Array(V);
    const stack = [];
    let timer = 0;
    let sccCount = 0;

    const dfs = (u) => {
      disc[u] = low[u] = ++timer;
      stack.push(u);
      onStack[u] = 1;

      for (const v of adj[u]) {
        if (disc[v] === 0) {
          dfs(v);
          if (low[v] < low[u]) low[u] = low[v];
        } else if (onStack[v]) {
          if (disc[v] < low[u]) low[u] = disc[v];
        }
      }

      if (low[u] === disc[u]) {
        sccCount++;
        while (true) {
          const w = stack.pop();
          onStack[w] = 0;
          if (w === u) break;
        }
      }
    };

    for (let i = 0; i < V; i++) {
      if (disc[i] === 0) dfs(i);
    }

    return sccCount;
  }
}
