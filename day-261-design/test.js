import { MinStack } from './solution.js';
const ms = new MinStack(); ms.push(-2); ms.push(0); ms.push(-3);
console.assert(ms.getMin() === -3, 'Test failed');
ms.pop(); console.assert(ms.getMin() === -2, 'Test failed');
console.log('PASS');
