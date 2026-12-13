// Day 260: Design Add and Search Words
// Category: Trie / DFS
// Time: O(L) | Space: O(N * L)

export class WordDictionary {
    constructor() { this.root = {}; }
    addWord(word) {
        let cur = this.root;
        for (const ch of word) cur = cur[ch] = cur[ch] || {};
        cur.end = true;
    }
    search(word) {
        const dfs = (idx, node) => {
            if (idx === word.length) return !!node.end;
            const ch = word[idx];
            if (ch === '.') {
                for (const k of Object.keys(node)) if (k !== 'end' && dfs(idx + 1, node[k])) return true;
                return false;
            }
            return node[ch] ? dfs(idx + 1, node[ch]) : false;
        };
        return dfs(0, this.root);
    }
}
