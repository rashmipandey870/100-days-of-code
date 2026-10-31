import { singleNumber } from './solution.js';
const res = singleNumber([1,2,1,3,2,5]).sort((a,b)=>a-b);
console.assert(JSON.stringify(res) === '[3,5]', 'Test 1 failed');
console.log('PASS');
