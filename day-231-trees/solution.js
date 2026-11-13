// Day 231: Flatten Binary Tree to Linked List
// Category: Trees / Morris
// Time: O(N) | Space: O(1)

export class TreeNode { constructor(v=0,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
export function flatten(root) {
    let cur = root;
    while (cur) {
        if (cur.left) {
            let pre = cur.left;
            while (pre.right) pre = pre.right;
            pre.right = cur.right;
            cur.right = cur.left;
            cur.left = null;
        }
        cur = cur.right;
    }
    return root;
}
