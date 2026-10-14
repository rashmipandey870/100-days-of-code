import { scheduleCourse } from './solution.js';
console.assert(scheduleCourse([[100,200],[200,1300],[1000,1250],[2000,3200]]) === 3, 'Test 1 failed');
console.assert(scheduleCourse([[1,2]]) === 1, 'Test 2 failed');
console.log('PASS');
