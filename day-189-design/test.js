import { LFUCache } from './solution.js';

const lfu = new LFUCache(2);
lfu.put(1, 1);
lfu.put(2, 2);
const a = lfu.get(1); // 1, freq 1 becomes 2
lfu.put(3, 3); // 2 evicted (minFreq was 1)
const b = lfu.get(2); // -1
const c = lfu.get(3); // 3, freq 3 becomes 2
lfu.put(4, 4); // 1 evicted (both 1 and 3 have freq 2, 1 was least recently accessed)
const d = lfu.get(1); // -1 (evicted)
const e = lfu.get(3); // 3
const f = lfu.get(4); // 4

const pass = a === 1 && b === -1 && c === 3 && d === -1 && e === 3 && f === 4;
console.log("LFU Cache Test:", pass ? "PASS" : "FAIL");
