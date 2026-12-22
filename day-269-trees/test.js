import { TreeNode, distanceK } from './solution.js';
const t = new TreeNode(5); const r = new TreeNode(3, t, new TreeNode(1));
console.assert(JSON.stringify(distanceK(r, t, 2)) === '[1]', 'Test failed');
console.log('PASS');
