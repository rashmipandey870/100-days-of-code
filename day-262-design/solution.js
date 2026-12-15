// Day 262: Insert Delete GetRandom O1
// Category: Design / Hashing
// Time: O(1) | Space: O(N)

export class RandomizedSet {
    constructor() { this.arr = []; this.idx = new Map(); }
    insert(val) {
        if (this.idx.has(val)) return false;
        this.idx.set(val, this.arr.length);
        this.arr.push(val);
        return true;
    }
    remove(val) {
        if (!this.idx.has(val)) return false;
        const i = this.idx.get(val), last = this.arr[this.arr.length - 1];
        this.arr[i] = last; this.idx.set(last, i);
        this.arr.pop(); this.idx.delete(val);
        return true;
    }
    getRandom() { return this.arr[Math.floor(Math.random() * this.arr.length)]; }
}
