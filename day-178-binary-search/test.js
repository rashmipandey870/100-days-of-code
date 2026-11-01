import { findMedianSortedArrays } from './solution.js';

const m1 = findMedianSortedArrays([1, 3], [2]);
console.log("Median Test 1 (odd):", m1 === 2 ? "PASS" : "FAIL");

const m2 = findMedianSortedArrays([1, 2], [3, 4]);
console.log("Median Test 2 (even):", m2 === 2.5 ? "PASS" : "FAIL");
