import { AutocompleteSystem } from './solution.js';

const ac = new AutocompleteSystem(["i love you", "island", "ironman", "i love leetcode"], [5, 3, 2, 2]);
const out1 = ac.input('i');
const out2 = ac.input(' ');
const out3 = ac.input('a');
const out4 = ac.input('#');

const pass = out1.length === 3 && out1[0] === "i love you" && out2[0] === "i love you" && out3.length === 0;
console.log("Autocomplete System Test:", pass ? "PASS" : "FAIL");
