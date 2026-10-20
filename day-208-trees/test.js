import { TreeNode, recoverTree } from './solution.js';
const r = new TreeNode(1, new TreeNode(3, null, new TreeNode(2)));
recoverTree(r);
console.assert(r.val === 3 && r.left.val === 1, 'Test 1 failed');
console.log('PASS');
