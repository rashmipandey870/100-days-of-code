import { countSmaller } from './solution.js';

const out = countSmaller([5, 2, 6, 1]);
const expected = [2, 1, 1, 0];
console.log("Count Smaller Numbers Test:", JSON.stringify(out) === JSON.stringify(expected) ? "PASS" : "FAIL");
