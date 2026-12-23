// Day 270: Diameter of Binary Tree
// Category: Trees / DFS
// Time: O(N) | Space: O(H)

export class TreeNode { constructor(v=0,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
export function diameterOfBinaryTree(root) {
    let best = 0;
    const h = n => {
        if (!n) return 0;
        const l = h(n.left), r = h(n.right);
        best = Math.max(best, l + r);
        return 1 + Math.max(l, r);
    };
    h(root);
    return best;
}
