import { findWords } from './solution.js';
const out = findWords([["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], ["oath","pea","eat","rain"]);
console.assert(out.includes("oath") && out.includes("eat") && out.length === 2, 'Test 1 failed');
console.log('PASS');
