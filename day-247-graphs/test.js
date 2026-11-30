import { solve } from './solution.js';
const b = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]];
solve(b);
console.assert(b[1][1] === 'X' && b[3][1] === 'O', 'Test failed');
console.log('PASS');
