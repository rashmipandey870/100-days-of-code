import { maxSlidingWindow } from './solution.js';

const out = maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3);
const expected = [3,3,5,5,6,7];
const pass = JSON.stringify(out) === JSON.stringify(expected);
console.log("Sliding Window Maximum Test:", pass ? "PASS" : "FAIL");
