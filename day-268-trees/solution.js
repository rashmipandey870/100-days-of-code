// Day 268: Binary Tree Zigzag Level Order
// Category: Trees / BFS
// Time: O(N) | Space: O(N)

export class TreeNode { constructor(v=0,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
export function zigzagLevelOrder(root) {
    if (!root) return [];
    const res = [], q = [root];
    let leftToRight = true;
    while (q.length) {
        const size = q.length, lvl = [];
        for (let i = 0; i < size; i++) {
            const node = q.shift();
            if (leftToRight) lvl.push(node.val); else lvl.unshift(node.val);
            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
        }
        res.push(lvl);
        leftToRight = !leftToRight;
    }
    return res;
}
