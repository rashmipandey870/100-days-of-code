import { merge } from './solution.js';
console.assert(JSON.stringify(merge([[1,3],[2,6],[8,10]])) === '[[1,6],[8,10]]', 'Test failed');
console.log('PASS');
