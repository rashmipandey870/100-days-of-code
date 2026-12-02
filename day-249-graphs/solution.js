// Day 249: Find Eventual Safe States
// Category: Graphs / 3-Color DFS
// Time: O(V + E) | Space: O(V)

export function eventualSafeNodes(graph) {
    const n = graph.length, state = new Array(n).fill(0);
    function safe(u) {
        if (state[u] !== 0) return state[u] === 2;
        state[u] = 1;
        for (const v of graph[u]) if (!safe(v)) return false;
        state[u] = 2;
        return true;
    }
    return Array.from({ length: n }, (_, i) => i).filter(safe);
}
