// Day 264: 4Sum Quadruplets
// Category: Two Pointers
// Time: O(N^3) | Space: O(1)

export function fourSum(nums, target) {
    nums.sort((a, b) => a - b);
    const res = [], n = nums.length;
    for (let i = 0; i < n - 3; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        for (let j = i + 1; j < n - 2; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;
            let l = j + 1, r = n - 1;
            while (l < r) {
                const s = nums[i] + nums[j] + nums[l] + nums[r];
                if (s === target) {
                    res.push([nums[i], nums[j], nums[l], nums[r]]);
                    while (l < r && nums[l] === nums[l + 1]) l++;
                    while (l < r && nums[r] === nums[r - 1]) r--;
                    l++; r--;
                } else if (s < target) l++; else r--;
            }
        }
    }
    return res;
}
