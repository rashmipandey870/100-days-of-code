// Day 241: Copy List with Random Pointer
// Category: Linked List / Hashing
// Time: O(N) | Space: O(N)

export class Node { constructor(v,n=null,r=null){this.val=v;this.next=n;this.random=r;} }
export function copyRandomList(head) {
    if (!head) return null;
    const map = new Map();
    let cur = head;
    while (cur) { map.set(cur, new Node(cur.val)); cur = cur.next; }
    cur = head;
    while (cur) {
        map.get(cur).next = map.get(cur.next) || null;
        map.get(cur).random = map.get(cur.random) || null;
        cur = cur.next;
    }
    return map.get(head);
}
