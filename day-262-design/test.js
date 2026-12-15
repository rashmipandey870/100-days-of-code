import { RandomizedSet } from './solution.js';
const rs = new RandomizedSet();
console.assert(rs.insert(1) && !rs.remove(2) && rs.insert(2) && rs.remove(1), 'Test failed');
console.log('PASS');
