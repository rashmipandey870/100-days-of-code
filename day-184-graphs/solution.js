// Day 184: Word Ladder II
// Category: Graphs / BFS + DFS Backtracking
// Companies: Amazon, Google
// Time Complexity: O(N * L + Pathways) where N = wordList.length, L = word length
// Space Complexity: O(N * L)

export function findLadders(beginWord, endWord, wordList) {
    const wordSet = new Set(wordList);
    if (!wordSet.has(endWord)) return [];

    const parents = new Map();
    let currentLevel = new Set([beginWord]);
    let reached = false;

    while (currentLevel.size > 0 && !reached) {
        for (const word of currentLevel) {
            wordSet.delete(word);
        }

        const nextLevel = new Set();
        for (const word of currentLevel) {
            for (let i = 0; i < word.length; i++) {
                for (let c = 97; c <= 122; c++) {
                    const char = String.fromCharCode(c);
                    if (char === word[i]) continue;
                    const nextWord = word.slice(0, i) + char + word.slice(i + 1);

                    if (wordSet.has(nextWord)) {
                        if (nextWord === endWord) reached = true;
                        nextLevel.add(nextWord);
                        if (!parents.has(nextWord)) parents.set(nextWord, []);
                        parents.get(nextWord).push(word);
                    }
                }
            }
        }
        currentLevel = nextLevel;
    }

    if (!reached) return [];

    const results = [];
    function backtrack(word, path) {
        if (word === beginWord) {
            results.push([...path].reverse());
            return;
        }
        const pars = parents.get(word) || [];
        for (const p of pars) {
            path.push(p);
            backtrack(p, path);
            path.pop();
        }
    }

    backtrack(endWord, [endWord]);
    return results;
}
