// Day 272: Subsets Bitmask Generation
// Category: Bit Manipulation
// Time: O(N * 2^N) | Space: O(N * 2^N)

export function subsets(nums) {
    const res = [], n = nums.length;
    for (let mask = 0; mask < (1 << n); mask++) {
        const cur = [];
        for (let i = 0; i < n; i++) if (mask & (1 << i)) cur.push(nums[i]);
        res.push(cur);
    }
    return res;
}
