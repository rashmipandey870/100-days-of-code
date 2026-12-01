// Day 248: Is Graph Bipartite
// Category: Graphs / 2-Coloring BFS
// Time: O(V + E) | Space: O(V)

export function isBipartite(graph) {
    const color = new Array(graph.length).fill(0);
    for (let i = 0; i < graph.length; i++) {
        if (color[i] !== 0) continue;
        const q = [i]; color[i] = 1;
        while (q.length) {
            const u = q.shift();
            for (const v of graph[u]) {
                if (color[v] === 0) { color[v] = -color[u]; q.push(v); }
                else if (color[v] === color[u]) return false;
            }
        }
    }
    return true;
}
