import { TreeNode, diameterOfBinaryTree } from './solution.js';
const t = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.assert(diameterOfBinaryTree(t) === 3, 'Test failed');
console.log('PASS');
