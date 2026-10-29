// Day 217: Vertical Order Traversal of Binary Tree
// Category: Trees / BFS + Sorting
// Time: O(N log N) | Space: O(N)

export class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val; this.left = left; this.right = right;
    }
}
export function verticalTraversal(root) {
    const nodes = [];
    function dfs(node, r, c) {
        if (!node) return;
        nodes.push([c, r, node.val]);
        dfs(node.left, r + 1, c - 1);
        dfs(node.right, r + 1, c + 1);
    }
    dfs(root, 0, 0);
    nodes.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
    const res = [];
    let prevCol = Infinity;
    for (const [c, , val] of nodes) {
        if (c !== prevCol) { res.push([]); prevCol = c; }
        res[res.length - 1].push(val);
    }
    return res;
}
