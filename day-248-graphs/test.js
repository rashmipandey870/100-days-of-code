import { isBipartite } from './solution.js';
console.assert(isBipartite([[1,3],[0,2],[1,3],[0,2]]) === true, 'Test failed');
console.assert(isBipartite([[1,2,3],[0,2],[0,1,3],[0,2]]) === false, 'Test failed');
console.log('PASS');
