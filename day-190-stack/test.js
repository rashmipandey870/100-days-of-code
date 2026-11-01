import { FreqStack } from './solution.js';

const fs = new FreqStack();
fs.push(5);
fs.push(7);
fs.push(5);
fs.push(7);
fs.push(4);
fs.push(5);

const r1 = fs.pop(); // 5
const r2 = fs.pop(); // 7
const r3 = fs.pop(); // 5
const r4 = fs.pop(); // 4

const pass = r1 === 5 && r2 === 7 && r3 === 5 && r4 === 4;
console.log("FreqStack Test:", pass ? "PASS" : "FAIL");
