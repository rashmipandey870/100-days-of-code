// Day 189: LFU Cache
// Category: Design / Doubly Linked List + Frequency Maps
// Companies: Amazon, Google, Microsoft
// Time Complexity: O(1) for get and put
// Space Complexity: O(capacity)

class Node {
    constructor(key, val) {
        this.key = key;
        this.val = val;
        this.freq = 1;
        this.prev = null;
        this.next = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = new Node(0, 0);
        this.tail = new Node(0, 0);
        this.head.next = this.tail;
        this.tail.prev = this.head;
        this.size = 0;
    }

    add(node) {
        node.next = this.head.next;
        node.prev = this.head;
        this.head.next.prev = node;
        this.head.next = node;
        this.size++;
    }

    remove(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
        this.size--;
    }

    removeTail() {
        if (this.size === 0) return null;
        const tailNode = this.tail.prev;
        this.remove(tailNode);
        return tailNode;
    }
}

export class LFUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.vals = new Map(); // key -> Node
        this.freqs = new Map(); // freq -> DoublyLinkedList
        this.minFreq = 0;
    }

    _update(node) {
        const curFreq = node.freq;
        const list = this.freqs.get(curFreq);
        list.remove(node);
        if (curFreq === this.minFreq && list.size === 0) {
            this.minFreq++;
        }
        node.freq++;
        if (!this.freqs.has(node.freq)) {
            this.freqs.set(node.freq, new DoublyLinkedList());
        }
        this.freqs.get(node.freq).add(node);
    }

    get(key) {
        if (!this.vals.has(key)) return -1;
        const node = this.vals.get(key);
        this._update(node);
        return node.val;
    }

    put(key, value) {
        if (this.capacity === 0) return;
        if (this.vals.has(key)) {
            const node = this.vals.get(key);
            node.val = value;
            this._update(node);
            return;
        }

        if (this.vals.size >= this.capacity) {
            const minList = this.freqs.get(this.minFreq);
            const toRemove = minList.removeTail();
            this.vals.delete(toRemove.key);
        }

        const newNode = new Node(key, value);
        this.vals.set(key, newNode);
        this.minFreq = 1;
        if (!this.freqs.has(1)) {
            this.freqs.set(1, new DoublyLinkedList());
        }
        this.freqs.get(1).add(newNode);
    }
}
