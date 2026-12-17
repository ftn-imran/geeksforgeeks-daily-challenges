/**
 * @param {number} V
 * @param {number[][]} edges
 * @returns {boolean}
 */

class Solution {
  isTree(V, edges) {
    if (edges.length !== V - 1) return false;

    const adj = Array.from({ length: V }, () => []);
    for (let i = 0; i < edges.length; i++) {
      const u = edges[i][0];
      const v = edges[i][1];
      adj[u].push(v);
      adj[v].push(u);
    }

    const visited = new Uint8Array(V);
    let count = 0;

    const dfs = (node) => {
      visited[node] = 1;
      count++;
      const neighbors = adj[node];
      for (let i = 0; i < neighbors.length; i++) {
        const next = neighbors[i];
        if (!visited[next]) {
          dfs(next);
        }
      }
    };

    dfs(0);
    return count === V;
  }
}
