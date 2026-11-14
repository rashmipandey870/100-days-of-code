// Day 232: Construct Binary Tree Preorder Postorder
// Category: Trees / Recursion
// Time: O(N) | Space: O(N)

export class TreeNode { constructor(v=0,l=null,r=null){this.val=v;this.left=l;this.right=r;} }
export function constructFromPrePost(pre, post) {
    if (!pre.length) return null;
    const root = new TreeNode(pre[0]);
    if (pre.length === 1) return root;
    const L = post.indexOf(pre[1]) + 1;
    root.left = constructFromPrePost(pre.slice(1, L + 1), post.slice(0, L));
    root.right = constructFromPrePost(pre.slice(L + 1), post.slice(L, -1));
    return root;
}
