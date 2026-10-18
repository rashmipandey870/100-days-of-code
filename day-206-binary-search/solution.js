// Day 206: Split Array Largest Sum
// Category: Binary Search on Answer
// Time: O(N log S) | Space: O(1)

export function splitArray(nums, k) {
    let lo = Math.max(...nums), hi = nums.reduce((a, b) => a + b, 0);
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        let parts = 1, cur = 0;
        for (const x of nums) {
            if (cur + x > mid) { parts++; cur = 0; }
            cur += x;
        }
        if (parts <= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
