import { TreeNode, maxPathSum } from './solution.js';

// Tree: [-10, 9, 20, null, null, 15, 7]
const root = new TreeNode(-10);
root.left = new TreeNode(9);
root.right = new TreeNode(20, new TreeNode(15), new TreeNode(7));

const res = maxPathSum(root);
console.log("Max Path Sum Test:", res === 42 ? "PASS" : "FAIL");
