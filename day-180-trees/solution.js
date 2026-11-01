// Day 180: Binary Tree Maximum Path Sum
// Category: Trees / Tree DP
// Companies: Meta, Google, Amazon, Microsoft
// Time Complexity: O(N)
// Space Complexity: O(H) recursion stack

export class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

export function maxPathSum(root) {
    let maxSum = -Infinity;

    function postOrder(node) {
        if (!node) return 0;

        // Max gain from left and right subtree (prune negatives to 0)
        const leftGain = Math.max(0, postOrder(node.left));
        const rightGain = Math.max(0, postOrder(node.right));

        // Path passing through this node as highest root of path
        const currentPathSum = node.val + leftGain + rightGain;
        maxSum = Math.max(maxSum, currentPathSum);

        // Return max branch contribution to parent
        return node.val + Math.max(leftGain, rightGain);
    }

    postOrder(root);
    return maxSum;
}
