import { longestIncreasingPath } from './solution.js';

const matrix = [
  [9,9,4],
  [6,6,8],
  [2,1,1]
];
const res = longestIncreasingPath(matrix);
console.log("Longest Increasing Path Test:", res === 4 ? "PASS" : "FAIL");
