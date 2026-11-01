import { NumMatrix } from './solution.js';

const matrix = [
  [3, 0, 1, 4, 2],
  [5, 6, 3, 2, 1],
  [1, 2, 0, 1, 5],
  [4, 1, 0, 1, 7],
  [1, 0, 3, 0, 5]
];

const nm = new NumMatrix(matrix);
const s1 = nm.sumRegion(2, 1, 4, 3); // 8
nm.update(3, 2, 2);
const s2 = nm.sumRegion(2, 1, 4, 3); // 10

const pass = s1 === 8 && s2 === 10;
console.log("Range Sum Query 2D Test:", pass ? "PASS" : "FAIL");
