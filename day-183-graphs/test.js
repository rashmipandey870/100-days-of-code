import { findOrder } from './solution.js';

const order = findOrder(4, [[1,0],[2,0],[3,1],[3,2]]);
const valid = (order[0] === 0 && (order[1] === 1 || order[1] === 2) && order[3] === 3);
console.log("Course Schedule II Test:", valid ? "PASS" : "FAIL");
