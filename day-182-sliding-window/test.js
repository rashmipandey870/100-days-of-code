import { minWindow } from './solution.js';

const out1 = minWindow("ADOBECODEBANC", "ABC");
console.log("Min Window Substring Test 1:", out1 === "BANC" ? "PASS" : "FAIL");

const out2 = minWindow("a", "aa");
console.log("Min Window Substring Test 2:", out2 === "" ? "PASS" : "FAIL");
