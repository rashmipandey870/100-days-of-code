import { TreeNode, pathSum } from './solution.js';
const t = new TreeNode(10, new TreeNode(5, new TreeNode(3), new TreeNode(2)), new TreeNode(-3, null, new TreeNode(11)));
console.assert(pathSum(t, 8) === 2, 'Test failed');
console.log('PASS');
