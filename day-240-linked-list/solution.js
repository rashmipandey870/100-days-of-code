// Day 240: Reverse Nodes in k-Group
// Category: Linked List
// Time: O(N) | Space: O(1)

export class ListNode { constructor(v=0,n=null){this.val=v;this.next=n;} }
export function reverseKGroup(head, k) {
    const dummy = new ListNode(0, head);
    let grpPrev = dummy;
    while (true) {
        let kth = grpPrev;
        for (let i = 0; i < k && kth; i++) kth = kth.next;
        if (!kth) break;
        const grpNext = kth.next;
        let prev = grpNext, cur = grpPrev.next;
        while (cur !== grpNext) {
            const tmp = cur.next;
            cur.next = prev;
            prev = cur;
            cur = tmp;
        }
        const tmp = grpPrev.next;
        grpPrev.next = kth;
        grpPrev = tmp;
    }
    return dummy.next;
}
