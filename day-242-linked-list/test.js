import { ListNode, sortList } from './solution.js';
const h = new ListNode(4, new ListNode(2, new ListNode(1, new ListNode(3))));
const s = sortList(h);
console.assert(s.val === 1 && s.next.val === 2 && s.next.next.val === 3, 'Test failed');
console.log('PASS');
