// Day 253: Ones and Zeroes 0-1 Knapsack
// Category: Dynamic Programming
// Time: O(L * M * N) | Space: O(M * N)

export function findMaxForm(strs, m, n) {
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (const s of strs) {
        let z = 0, o = 0;
        for (const ch of s) ch === '0' ? z++ : o++;
        for (let i = m; i >= z; i--)
            for (let j = n; j >= o; j--)
                dp[i][j] = Math.max(dp[i][j], dp[i - z][j - o] + 1);
    }
    return dp[m][n];
}
