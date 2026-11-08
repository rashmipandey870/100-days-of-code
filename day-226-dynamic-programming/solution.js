// Day 226: Longest Palindromic Subsequence
// Category: Dynamic Programming
// Time: O(N^2) | Space: O(N)

export function longestPalindromeSubseq(s) {
    const n = s.length;
    let dp = new Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
        const next = new Array(n).fill(0);
        next[i] = 1;
        for (let j = i + 1; j < n; j++) {
            next[j] = s[i] === s[j] ? 2 + dp[j - 1] : Math.max(dp[j], next[j - 1]);
        }
        dp = next;
    }
    return dp[n - 1];
}
