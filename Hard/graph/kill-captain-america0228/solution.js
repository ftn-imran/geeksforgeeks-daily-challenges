/**
 * @param {number} n
 * @param {number[][]} gates
 * @return {number}
 */

class Solution {
  reachableRooms(n, gates) {
    const adj = Array.from({ length: n + 1 }, () => []);
    const revAdj = Array.from({ length: n + 1 }, () => []);

    for (const [u, v] of gates) {
      adj[u].push(v);
      revAdj[v].push(u);
    }

    const explore = (u, graph, visited) => {
      visited[u] = true;
      let count = 1;

      for (const v of graph[u]) {
        if (!visited[v]) {
          count += explore(v, graph, visited);
        }
      }

      return count;
    };

    let visited = new Array(n + 1).fill(false);
    let candidate = 1;

    for (let i = 1; i <= n; i++) {
      if (!visited[i]) {
        explore(i, revAdj, visited);
        candidate = i;
      }
    }

    visited = new Array(n + 1).fill(false);
    if (explore(candidate, revAdj, visited) !== n) {
      return 0;
    }

    visited = new Array(n + 1).fill(false);
    return explore(candidate, adj, visited);
  }
}
