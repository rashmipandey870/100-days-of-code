// Day 242: Sort List Merge Sort
// Category: Linked List / Divide & Conquer
// Time: O(N log N) | Space: O(log N)

export class ListNode { constructor(v=0,n=null){this.val=v;this.next=n;} }
export function sortList(head) {
    if (!head || !head.next) return head;
    let slow = head, fast = head.next;
    while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
    const mid = slow.next; slow.next = null;
    let l = sortList(head), r = sortList(mid);
    const dummy = new ListNode(0); let cur = dummy;
    while (l && r) {
        if (l.val < r.val) { cur.next = l; l = l.next; }
        else { cur.next = r; r = r.next; }
        cur = cur.next;
    }
    cur.next = l || r;
    return dummy.next;
}
