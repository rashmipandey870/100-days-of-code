// Day 251: Minimum Path Sum Grid
// Category: Dynamic Programming
// Time: O(M * N) | Space: O(N)

export function minPathSum(grid) {
    const m = grid.length, n = grid[0].length;
    const dp = new Array(n).fill(Infinity);
    dp[0] = 0;
    for (let r = 0; r < m; r++) {
        dp[0] += grid[r][0];
        for (let c = 1; c < n; c++) dp[c] = Math.min(dp[c], dp[c - 1]) + grid[r][c];
    }
    return dp[n - 1];
}
