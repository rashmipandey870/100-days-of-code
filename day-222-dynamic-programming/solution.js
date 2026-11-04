// Day 222: Target Sum Ways
// Category: Dynamic Programming
// Time: O(N * S) | Space: O(S)

export function findTargetSumWays(nums, target) {
    const sum = nums.reduce((a, b) => a + b, 0);
    if ((sum + target) % 2 !== 0 || Math.abs(target) > sum) return 0;
    const s = (sum + target) / 2;
    const dp = new Array(s + 1).fill(0);
    dp[0] = 1;
    for (const num of nums) {
        for (let j = s; j >= num; j--) dp[j] += dp[j - num];
    }
    return dp[s];
}
