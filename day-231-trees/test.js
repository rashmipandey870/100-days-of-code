import { TreeNode, flatten } from './solution.js';
const r = new TreeNode(1, new TreeNode(2, new TreeNode(3), new TreeNode(4)), new TreeNode(5));
flatten(r);
console.assert(r.right.val === 2 && r.right.right.val === 3, 'Test failed');
console.log('PASS');
