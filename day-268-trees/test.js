import { TreeNode, zigzagLevelOrder } from './solution.js';
const t = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.assert(JSON.stringify(zigzagLevelOrder(t)) === '[[3],[20,9],[15,7]]', 'Test failed');
console.log('PASS');
