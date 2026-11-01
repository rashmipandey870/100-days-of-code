import { reorganizeString } from './solution.js';

const s1 = reorganizeString("aab");
const pass1 = (s1 === "aba");

const s2 = reorganizeString("aaab");
const pass2 = (s2 === "");

console.log("Reorganize String Test:", pass1 && pass2 ? "PASS" : "FAIL");
