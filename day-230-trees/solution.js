// Day 230: Path Sum III Prefix Sum
// Category: Trees / Prefix Sum
// Time: O(N) | Space: O(N)

export class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val; this.left = left; this.right = right;
    }
}
export function pathSum(root, targetSum) {
    const map = new Map([[0, 1]]);
    function dfs(node, cur) {
        if (!node) return 0;
        cur += node.val;
        let count = map.get(cur - targetSum) || 0;
        map.set(cur, (map.get(cur) || 0) + 1);
        count += dfs(node.left, cur) + dfs(node.right, cur);
        map.set(cur, map.get(cur) - 1);
        return count;
    }
    return dfs(root, 0);
}
