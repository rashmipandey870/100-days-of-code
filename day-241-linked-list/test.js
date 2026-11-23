import { Node, copyRandomList } from './solution.js';
const a = new Node(7), b = new Node(13); a.next = b; b.random = a;
const c = copyRandomList(a);
console.assert(c !== a && c.next.random === c, 'Test failed');
console.log('PASS');
