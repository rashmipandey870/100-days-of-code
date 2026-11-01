// Day 191: Design Search Autocomplete System
// Category: Trie / Design
// Companies: Amazon, Google, Microsoft
// Time Complexity: O(P + Q log 3) where P = prefix length, Q = matched sentences
// Space Complexity: O(Total characters in sentences)

class TrieNode {
    constructor() {
        this.children = new Map();
        this.counts = new Map(); // sentence -> count
    }
}

export class AutocompleteSystem {
    constructor(sentences, times) {
        this.root = new TrieNode();
        this.currentSentence = "";
        this.currNode = this.root;

        for (let i = 0; i < sentences.length; i++) {
            this.insert(sentences[i], times[i]);
        }
    }

    insert(sentence, count) {
        let node = this.root;
        for (const ch of sentence) {
            if (!node.children.has(ch)) {
                node.children.set(ch, new TrieNode());
            }
            node = node.children.get(ch);
            node.counts.set(sentence, (node.counts.get(sentence) || 0) + count);
        }
    }

    input(c) {
        if (c === '#') {
            this.insert(this.currentSentence, 1);
            this.currentSentence = "";
            this.currNode = this.root;
            return [];
        }

        this.currentSentence += c;
        if (!this.currNode || !this.currNode.children.has(c)) {
            this.currNode = null;
            return [];
        }

        this.currNode = this.currNode.children.get(c);
        const entries = Array.from(this.currNode.counts.entries());

        entries.sort((a, b) => {
            if (b[1] !== a[1]) return b[1] - a[1];
            return a[0].localeCompare(b[0]);
        });

        return entries.slice(0, 3).map(e => e[0]);
    }
}
