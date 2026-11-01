import { maxEnvelopes } from './solution.js';

const env = [[5,4],[6,4],[6,7],[2,3]];
const res = maxEnvelopes(env);
console.log("Russian Doll Envelopes Test:", res === 3 ? "PASS" : "FAIL");
