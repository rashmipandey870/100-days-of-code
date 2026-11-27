// Day 201: Sliding Window Median (LeetCode 480 - Hard)
// Category: Heaps / Sliding Window / Design
// Companies: Google, Meta, Amazon, Microsoft
// Time Complexity: O(N log K)
// Space Complexity: O(K)

/**
 * Generic Binary Heap Implementation supporting custom comparator.
 */
export class Heap {
    constructor(compare) {
        this.data = [];
        this.compare = compare; // (a, b) => positive if a has higher priority than b
    }

    size() {
        return this.data.length;
    }

    peek() {
        return this.data.length > 0 ? this.data[0] : null;
    }

    push(val) {
        this.data.push(val);
        this.siftUp(this.data.length - 1);
    }

    pop() {
        if (this.data.length === 0) return null;
        const top = this.data[0];
        const bottom = this.data.pop();
        if (this.data.length > 0) {
            this.data[0] = bottom;
            this.siftDown(0);
        }
        return top;
    }

    siftUp(idx) {
        while (idx > 0) {
            const parent = Math.floor((idx - 1) / 2);
            if (this.compare(this.data[idx], this.data[parent]) > 0) {
                [this.data[idx], this.data[parent]] = [this.data[parent], this.data[idx]];
                idx = parent;
            } else {
                break;
            }
        }
    }

    siftDown(idx) {
        const len = this.data.length;
        while (true) {
            let best = idx;
            const left = 2 * idx + 1;
            const right = 2 * idx + 2;

            if (left < len && this.compare(this.data[left], this.data[best]) > 0) {
                best = left;
            }
            if (right < len && this.compare(this.data[right], this.data[best]) > 0) {
                best = right;
            }

            if (best !== idx) {
                [this.data[idx], this.data[best]] = [this.data[best], this.data[idx]];
                idx = best;
            } else {
                break;
            }
        }
    }
}

/**
 * DualHeap manager maintaining median with Lazy Deletion via Hash Map.
 */
export class DualHeap {
    constructor(k) {
        // small: max-heap (larger values have higher priority)
        this.small = new Heap((a, b) => a - b);
        // large: min-heap (smaller values have higher priority)
        this.large = new Heap((a, b) => b - a);
        this.delayed = new Map();
        this.k = k;
        this.smallSize = 0;
        this.largeSize = 0;
    }

    /**
     * Purges invalid (logically deleted) elements from the top of the heap.
     */
    prune(heap) {
        while (heap.size() > 0) {
            const top = heap.peek();
            const count = this.delayed.get(top) || 0;
            if (count > 0) {
                if (count === 1) {
                    this.delayed.delete(top);
                } else {
                    this.delayed.set(top, count - 1);
                }
                heap.pop();
            } else {
                break;
            }
        }
    }

    /**
     * Maintains size invariant: smallSize == largeSize or smallSize == largeSize + 1
     */
    makeBalance() {
        if (this.smallSize > this.largeSize + 1) {
            const val = this.small.pop();
            this.large.push(val);
            this.smallSize--;
            this.largeSize++;
            this.prune(this.small);
        } else if (this.smallSize < this.largeSize) {
            const val = this.large.pop();
            this.small.push(val);
            this.smallSize++;
            this.largeSize--;
            this.prune(this.large);
        }
    }

    /**
     * Inserts a new element into the dual-heap system.
     */
    insert(num) {
        if (this.small.size() === 0 || num <= this.small.peek()) {
            this.small.push(num);
            this.smallSize++;
        } else {
            this.large.push(num);
            this.largeSize++;
        }
        this.makeBalance();
    }

    /**
     * Marks an outgoing element for lazy removal.
     */
    erase(num) {
        this.delayed.set(num, (this.delayed.get(num) || 0) + 1);
        if (num <= this.small.peek()) {
            this.smallSize--;
            if (num === this.small.peek()) {
                this.prune(this.small);
            }
        } else {
            this.largeSize--;
            if (this.large.size() > 0 && num === this.large.peek()) {
                this.prune(this.large);
            }
        }
        this.makeBalance();
    }

    /**
     * Retrieves the median of the current window in O(1).
     */
    getMedian() {
        if (this.k % 2 === 1) {
            return this.small.peek();
        } else {
            return (this.small.peek() + this.large.peek()) / 2.0;
        }
    }
}

/**
 * Calculates sliding window median for array nums with window size k.
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
export function medianSlidingWindow(nums, k) {
    if (!nums || nums.length === 0 || k <= 0) return [];
    const dh = new DualHeap(k);

    for (let i = 0; i < k; i++) {
        dh.insert(nums[i]);
    }

    const result = [dh.getMedian()];

    for (let i = k; i < nums.length; i++) {
        dh.insert(nums[i]);
        dh.erase(nums[i - k]);
        result.push(dh.getMedian());
    }

    return result;
}
