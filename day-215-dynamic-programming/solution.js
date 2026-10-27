// Day 215: Wildcard Matching
// Category: Dynamic Programming
// Time: O(M * N) | Space: O(N)

export function isMatch(s, p) {
    const m = s.length, n = p.length;
    let dp = new Array(n + 1).fill(false);
    dp[0] = true;
    for (let j = 1; j <= n; j++) {
        if (p[j - 1] === '*') dp[j] = dp[j - 1];
    }
    for (let i = 1; i <= m; i++) {
        const next = new Array(n + 1).fill(false);
        for (let j = 1; j <= n; j++) {
            if (p[j - 1] === '*') next[j] = next[j - 1] || dp[j];
            else if (p[j - 1] === '?' || s[i - 1] === p[j - 1]) next[j] = dp[j - 1];
        }
        dp = next;
    }
    return dp[n];
}
