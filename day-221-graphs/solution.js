// Day 221: Redundant Connection Union Find
// Category: Graphs / Disjoint Set
// Time: O(N * alpha(N)) | Space: O(N)

export function findRedundantConnection(edges) {
    const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);
    const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));
    for (const [u, v] of edges) {
        const pu = find(u), pv = find(v);
        if (pu === pv) return [u, v];
        parent[pu] = pv;
    }
    return [];
}
