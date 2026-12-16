// Day 263: 3Sum Closest Target
// Category: Two Pointers
// Time: O(N^2) | Space: O(1)

export function threeSumClosest(nums, target) {
    nums.sort((a, b) => a - b);
    let best = nums[0] + nums[1] + nums[2];
    for (let i = 0; i < nums.length - 2; i++) {
        let l = i + 1, r = nums.length - 1;
        while (l < r) {
            const s = nums[i] + nums[l] + nums[r];
            if (Math.abs(s - target) < Math.abs(best - target)) best = s;
            if (s < target) l++; else if (s > target) r--; else return s;
        }
    }
    return best;
}
