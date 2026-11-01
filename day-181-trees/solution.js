// Day 181: Serialize and Deserialize Binary Tree
// Category: Trees / Design
// Companies: Amazon, Microsoft, Meta, Uber
// Time Complexity: O(N)
// Space Complexity: O(N)

export class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

export function serialize(root) {
    const parts = [];
    function dfs(node) {
        if (!node) {
            parts.push('#');
            return;
        }
        parts.push(String(node.val));
        dfs(node.left);
        dfs(node.right);
    }
    dfs(root);
    return parts.join(',');
}

export function deserialize(data) {
    const tokens = data.split(',');
    let idx = 0;

    function build() {
        if (idx >= tokens.length || tokens[idx] === '#') {
            idx++;
            return null;
        }
        const val = parseInt(tokens[idx++], 10);
        const node = new TreeNode(val);
        node.left = build();
        node.right = build();
        return node;
    }

    return build();
}
