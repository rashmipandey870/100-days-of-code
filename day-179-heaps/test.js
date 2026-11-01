import { ListNode, mergeKLists } from './solution.js';

function toList(arr) {
    const dummy = new ListNode(0);
    let curr = dummy;
    for (const v of arr) {
        curr.next = new ListNode(v);
        curr = curr.next;
    }
    return dummy.next;
}

function toArray(head) {
    const res = [];
    while (head) {
        res.push(head.val);
        head = head.next;
    }
    return res;
}

const l1 = toList([1, 4, 5]);
const l2 = toList([1, 3, 4]);
const l3 = toList([2, 6]);

const merged = mergeKLists([l1, l2, l3]);
const out = toArray(merged);
const expected = [1, 1, 2, 3, 4, 4, 5, 6];
console.log("Merge K Sorted Lists Test:", JSON.stringify(out) === JSON.stringify(expected) ? "PASS" : "FAIL");
