import { constructFromPrePost } from './solution.js';
const r = constructFromPrePost([1,2,4,5,3,6,7], [4,5,2,6,7,3,1]);
console.assert(r.val === 1 && r.left.val === 2 && r.right.val === 3, 'Test failed');
console.log('PASS');
