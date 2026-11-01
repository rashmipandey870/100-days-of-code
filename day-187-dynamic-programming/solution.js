// Day 187: Russian Doll Envelopes
// Category: Dynamic Programming / Binary Search (LIS)
// Companies: Google, Amazon
// Time Complexity: O(N log N)
// Space Complexity: O(N)

export function maxEnvelopes(envelopes) {
    if (!envelopes || envelopes.length === 0) return 0;

    // Sort width ascending; if equal, sort height descending
    envelopes.sort((a, b) => a[0] === b[0] ? b[1] - a[1] : a[0] - b[0]);

    // Find LIS on heights using binary search
    const tails = [];
    for (const [_, h] of envelopes) {
        let l = 0;
        let r = tails.length;
        while (l < r) {
            const mid = Math.floor((l + r) / 2);
            if (tails[mid] < h) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }
        if (l === tails.length) {
            tails.push(h);
        } else {
            tails[l] = h;
        }
    }

    return tails.length;
}
