// Day 199: Reorganize String
// Category: Greedy / Max-Heap
// Companies: Amazon, Microsoft, Google
// Time Complexity: O(N log A) where A <= 26 alphabet size
// Space Complexity: O(A)

export function reorganizeString(s) {
    const counts = new Map();
    for (const c of s) {
        counts.set(c, (counts.get(c) || 0) + 1);
    }

    const pq = Array.from(counts.entries()); // [char, freq]
    pq.sort((a, b) => b[1] - a[1]);

    if (pq[0][1] > Math.ceil(s.length / 2)) {
        return "";
    }

    let result = new Array(s.length);
    let idx = 0;

    for (const [char, freq] of pq) {
        for (let i = 0; i < freq; i++) {
            if (idx >= s.length) idx = 1;
            result[idx] = char;
            idx += 2;
        }
    }

    return result.join('');
}
