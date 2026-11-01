// Day 220: Dungeon Game Min Initial HP
// Category: Dynamic Programming
// Time: O(M * N) | Space: O(N)

export function calculateMinimumHP(dungeon) {
    const m = dungeon.length, n = dungeon[0].length;
    const dp = new Array(n + 1).fill(Infinity);
    dp[n - 1] = 1;
    for (let r = m - 1; r >= 0; r--) {
        for (let c = n - 1; c >= 0; c--) {
            const need = Math.min(dp[c], dp[c + 1]) - dungeon[r][c];
            dp[c] = Math.max(1, need);
        }
    }
    return dp[0];
}
