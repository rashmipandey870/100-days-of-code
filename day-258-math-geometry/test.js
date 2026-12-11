import { setZeroes } from './solution.js';
const m = [[1,1,1],[1,0,1],[1,1,1]];
setZeroes(m);
console.assert(JSON.stringify(m) === '[[1,0,1],[0,0,0],[1,0,1]]', 'Test failed');
console.log('PASS');
