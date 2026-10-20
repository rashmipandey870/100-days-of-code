// Day 208: Recover Binary Search Tree
// Category: Trees / Inorder DFS
// Time: O(N) | Space: O(H)

export class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val; this.left = left; this.right = right;
    }
}
export function recoverTree(root) {
    let first = null, second = null, prev = new TreeNode(-Infinity);
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        if (prev.val > node.val) {
            if (!first) first = prev;
            second = node;
        }
        prev = node;
        inorder(node.right);
    }
    inorder(root);
    [first.val, second.val] = [second.val, first.val];
    return root;
}
