import { accountsMerge } from './solution.js';
const out = accountsMerge([["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"]]);
console.assert(out.length === 2, 'Test failed');
console.log('PASS');
