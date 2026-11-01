// Day 197: Word Break II
// Category: Dynamic Programming / Backtracking Memoization
// Companies: Amazon, Google, Bloomberg
// Time Complexity: O(2^N * N)
// Space Complexity: O(2^N * N)

export function wordBreak(s, wordDict) {
    const wordSet = new Set(wordDict);
    const memo = new Map();

    function dfs(start) {
        if (memo.has(start)) return memo.get(start);
        const sentences = [];

        if (start === s.length) {
            sentences.push("");
            return sentences;
        }

        for (let end = start + 1; end <= s.length; end++) {
            const prefix = s.substring(start, end);
            if (wordSet.has(prefix)) {
                const subSentences = dfs(end);
                for (const sub of subSentences) {
                    sentences.push(prefix + (sub ? " " + sub : ""));
                }
            }
        }

        memo.set(start, sentences);
        return sentences;
    }

    return dfs(0);
}
