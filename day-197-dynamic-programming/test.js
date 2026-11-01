import { wordBreak } from './solution.js';

const out = wordBreak("catsanddog", ["cat","cats","and","sand","dog"]);
const pass = out.includes("cats and dog") && out.includes("cat sand dog") && out.length === 2;
console.log("Word Break II Test:", pass ? "PASS" : "FAIL");
