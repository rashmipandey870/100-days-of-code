// Day 244: Top K Frequent Words
// Category: Heaps / Hashing
// Time: O(N log K) | Space: O(N)

export function topKFrequent(words, k) {
    const freq = new Map();
    for (const w of words) freq.set(w, (freq.get(w) || 0) + 1);
    return [...freq.keys()]
        .sort((a, b) => freq.get(b) - freq.get(a) || a.localeCompare(b))
        .slice(0, k);
}
