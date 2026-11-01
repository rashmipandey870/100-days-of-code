import { minDistance } from './solution.js';

const d1 = minDistance("horse", "ros");
console.log("Edit Distance Test 1:", d1 === 3 ? "PASS" : "FAIL");

const d2 = minDistance("intention", "execution");
console.log("Edit Distance Test 2:", d2 === 5 ? "PASS" : "FAIL");
