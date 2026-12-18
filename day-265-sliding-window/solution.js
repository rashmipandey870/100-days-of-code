// Day 265: Max Consecutive Ones III
// Category: Sliding Window
// Time: O(N) | Space: O(1)

export function longestOnes(nums, k) {
    let l = 0, zeros = 0, best = 0;
    for (let r = 0; r < nums.length; r++) {
        if (nums[r] === 0) zeros++;
        while (zeros > k) if (nums[l++] === 0) zeros--;
        best = Math.max(best, r - l + 1);
    }
    return best;
}
