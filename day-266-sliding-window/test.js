import { checkInclusion } from './solution.js';
console.assert(checkInclusion("ab", "eidbaooo") === true, 'Test failed');
console.assert(checkInclusion("ab", "eidboaoo") === false, 'Test failed');
console.log('PASS');
