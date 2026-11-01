import { totalNQueens } from './solution.js';

const q4 = totalNQueens(4); // 2
const q8 = totalNQueens(8); // 92
const pass = q4 === 2 && q8 === 92;
console.log("N-Queens II Bitmask Test:", pass ? "PASS" : "FAIL");
