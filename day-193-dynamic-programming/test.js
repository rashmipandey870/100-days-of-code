import { canCross } from './solution.js';

const t1 = canCross([0,1,3,5,6,8,12,17]);
console.log("Frog Jump Test 1:", t1 === true ? "PASS" : "FAIL");

const t2 = canCross([0,1,2,3,4,8,9,11]);
console.log("Frog Jump Test 2:", t2 === false ? "PASS" : "FAIL");
