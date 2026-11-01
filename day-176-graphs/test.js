import { alienOrder } from './solution.js';

const res1 = alienOrder(["wrt","wrf","er","ett","rftt"]);
console.log("Alien Dictionary Test 1:", res1 === "wertf" ? "PASS" : "FAIL");

const res2 = alienOrder(["z","x","z"]);
console.log("Alien Dictionary Test 2 (Cycle detection):", res2 === "" ? "PASS" : "FAIL");
