// Day 190: Maximum Frequency Stack
// Category: Stack / Hash Table
// Companies: Amazon, Microsoft
// Time Complexity: O(1) push and pop
// Space Complexity: O(N)

export class FreqStack {
    constructor() {
        this.freq = new Map();
        this.group = new Map();
        this.maxFreq = 0;
    }

    push(val) {
        const count = (this.freq.get(val) || 0) + 1;
        this.freq.set(val, count);

        if (count > this.maxFreq) {
            this.maxFreq = count;
        }

        if (!this.group.has(count)) {
            this.group.set(count, []);
        }
        this.group.get(count).push(val);
    }

    pop() {
        const stack = this.group.get(this.maxFreq);
        const val = stack.pop();

        this.freq.set(val, this.freq.get(val) - 1);
        if (stack.length === 0) {
            this.maxFreq--;
        }
        return val;
    }
}
