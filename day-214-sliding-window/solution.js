// Day 214: Subarrays with K Different Integers
// Category: Sliding Window
// Time: O(N) | Space: O(K)

export function subarraysWithKDistinct(nums, k) {
    function atMost(goal) {
        const freq = new Map();
        let l = 0, res = 0;
        for (let r = 0; r < nums.length; r++) {
            freq.set(nums[r], (freq.get(nums[r]) || 0) + 1);
            while (freq.size > goal) {
                freq.set(nums[l], freq.get(nums[l]) - 1);
                if (freq.get(nums[l]) === 0) freq.delete(nums[l]);
                l++;
            }
            res += r - l + 1;
        }
        return res;
    }
    return atMost(k) - atMost(k - 1);
}
