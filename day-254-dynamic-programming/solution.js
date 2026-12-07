// Day 254: Perfect Squares Min Count
// Category: Dynamic Programming
// Time: O(N sqrt(N)) | Space: O(N)

export function numSquares(n) {
    const dp = new Array(n + 1).fill(Infinity);
    dp[0] = 0;
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j * j <= i; j++) dp[i] = Math.min(dp[i], dp[i - j * j] + 1);
    }
    return dp[n];
}
