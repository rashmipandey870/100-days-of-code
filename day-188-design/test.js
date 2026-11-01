import { LRUCache } from './solution.js';

const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
const t1 = cache.get(1); // returns 1
cache.put(3, 3); // evicts key 2
const t2 = cache.get(2); // returns -1
cache.put(4, 4); // evicts key 1
const t3 = cache.get(1); // returns -1
const t4 = cache.get(3); // returns 3
const t5 = cache.get(4); // returns 4

const pass = t1 === 1 && t2 === -1 && t3 === -1 && t4 === 3 && t5 === 4;
console.log("LRU Cache Test:", pass ? "PASS" : "FAIL");
