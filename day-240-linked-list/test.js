import { ListNode, reverseKGroup } from './solution.js';
const h = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4))));
const res = reverseKGroup(h, 2);
console.assert(res.val === 2 && res.next.val === 1 && res.next.next.val === 4, 'Test failed');
console.log('PASS');
