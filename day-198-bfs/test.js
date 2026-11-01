import { removeInvalidParentheses } from './solution.js';

const res = removeInvalidParentheses("()())()");
const pass = res.includes("(())()") && res.includes("()()()");
console.log("Remove Invalid Parentheses Test:", pass ? "PASS" : "FAIL");
