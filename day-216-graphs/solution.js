// Day 216: Minimum Height Trees
// Category: Graphs / Topological Trim
// Time: O(V) | Space: O(V)

export function findMinHeightTrees(n, edges) {
    if (n === 1) return [0];
    const adj = Array.from({ length: n }, () => new Set());
    for (const [u, v] of edges) { adj[u].add(v); adj[v].add(u); }
    let leaves = [];
    for (let i = 0; i < n; i++) if (adj[i].size === 1) leaves.push(i);
    let rem = n;
    while (rem > 2) {
        rem -= leaves.length;
        const next = [];
        for (const leaf of leaves) {
            const nb = [...adj[leaf]][0];
            adj[nb].delete(leaf);
            if (adj[nb].size === 1) next.push(nb);
        }
        leaves = next;
    }
    return leaves;
}
