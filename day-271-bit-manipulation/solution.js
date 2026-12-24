// Day 271: Counting Bits DP
// Category: Bit Manipulation / DP
// Time: O(N) | Space: O(N)

export function countBits(n) {
    const dp = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);
    return dp;
}
