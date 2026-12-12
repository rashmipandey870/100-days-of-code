// Day 259: Implement Trie Prefix Tree
// Category: Trie / Design
// Time: O(L) | Space: O(N * L)

export class Trie {
    constructor() { this.root = {}; }
    insert(word) {
        let cur = this.root;
        for (const ch of word) cur = cur[ch] = cur[ch] || {};
        cur.end = true;
    }
    search(word) {
        let cur = this.root;
        for (const ch of word) { if (!cur[ch]) return false; cur = cur[ch]; }
        return !!cur.end;
    }
    startsWith(prefix) {
        let cur = this.root;
        for (const ch of prefix) { if (!cur[ch]) return false; cur = cur[ch]; }
        return true;
    }
}
