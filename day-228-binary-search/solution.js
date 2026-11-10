// Day 228: Capacity To Ship Packages Within D Days
// Category: Binary Search
// Time: O(N log S) | Space: O(1)

export function shipWithinDays(weights, days) {
    let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        let d = 1, cur = 0;
        for (const w of weights) {
            if (cur + w > mid) { d++; cur = 0; }
            cur += w;
        }
        if (d <= days) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
