import { isInterleave } from './solution.js';
console.assert(isInterleave("aabcc", "dbbca", "aadbbcbcac") === true, 'Test 1 failed');
console.assert(isInterleave("aabcc", "dbbca", "aadbbbaccc") === false, 'Test 2 failed');
console.log('PASS');
