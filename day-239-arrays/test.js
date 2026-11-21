import { insert } from './solution.js';
console.assert(JSON.stringify(insert([[1,3],[6,9]], [2,5])) === '[[1,5],[6,9]]', 'Test failed');
console.log('PASS');
