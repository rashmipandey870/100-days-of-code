// Day 269: All Nodes Distance K in Binary Tree
// Category: Trees / Graph BFS
// Time: O(N) | Space: O(N)

export class TreeNode { constructor(v=0,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
export function distanceK(root, target, k) {
    const parent = new Map();
    const mark = (node, p) => { if (!node) return; parent.set(node, p); mark(node.left, node); mark(node.right, node); };
    mark(root, null);
    const q = [[target, 0]], vis = new Set([target]), res = [];
    while (q.length) {
        const [u, d] = q.shift();
        if (d === k) { res.push(u.val); continue; }
        for (const nxt of [u.left, u.right, parent.get(u)]) {
            if (nxt && !vis.has(nxt)) { vis.add(nxt); q.push([nxt, d + 1]); }
        }
    }
    return res;
}
