// Day 250: Triangle Minimum Path Sum
// Category: Dynamic Programming
// Time: O(N^2) | Space: O(N)

export function minimumTotal(triangle) {
    const dp = [...triangle[triangle.length - 1]];
    for (let r = triangle.length - 2; r >= 0; r--) {
        for (let c = 0; c <= r; c++) {
            dp[c] = triangle[r][c] + Math.min(dp[c], dp[c + 1]);
        }
    }
    return dp[0];
}
