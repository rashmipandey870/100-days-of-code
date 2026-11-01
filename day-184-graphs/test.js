import { findLadders } from './solution.js';

const res = findLadders("hit", "cog", ["hot","dot","dog","lot","log","cog"]);
console.log("Word Ladder II Test:", res.length === 2 && res[0].length === 5 ? "PASS" : "FAIL");
