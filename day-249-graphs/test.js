import { eventualSafeNodes } from './solution.js';
console.assert(JSON.stringify(eventualSafeNodes([[1,2],[2,3],[5],[0],[5],[],[]])) === '[2,4,5,6]', 'Test failed');
console.log('PASS');
