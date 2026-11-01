import { trapRainWater } from './solution.js';

const grid = [
  [1,4,3,1,3,2],
  [3,2,1,3,2,4],
  [2,3,3,2,3,1]
];
const res = trapRainWater(grid);
console.log("Trapping Rain Water II Test:", res === 4 ? "PASS" : "FAIL");
