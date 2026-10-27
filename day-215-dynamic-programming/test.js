import { isMatch } from './solution.js';
console.assert(isMatch("adceb", "*a*b") === true, 'Test 1 failed');
console.assert(isMatch("acdcb", "a*c?b") === false, 'Test 2 failed');
console.log('PASS');
