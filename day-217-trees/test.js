import { TreeNode, verticalTraversal } from './solution.js';
const t = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.assert(JSON.stringify(verticalTraversal(t)) === '[[9],[3,15],[20],[7]]', 'Test 1 failed');
console.log('PASS');
