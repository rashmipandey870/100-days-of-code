import { findRedundantConnection } from './solution.js';
console.assert(JSON.stringify(findRedundantConnection([[1,2],[1,3],[2,3]])) === '[2,3]', 'Test failed');
console.log('PASS');
