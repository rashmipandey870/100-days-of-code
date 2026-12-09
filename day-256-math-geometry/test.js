import { rotate } from './solution.js';
const m = [[1,2,3],[4,5,6],[7,8,9]];
rotate(m);
console.assert(JSON.stringify(m) === '[[7,4,1],[8,5,2],[9,6,3]]', 'Test failed');
console.log('PASS');
