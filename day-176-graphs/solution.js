// Day 176: Alien Dictionary
// Category: Graphs / Topological Sort
// Companies: Google, Amazon, Meta, Airbnb
// Time Complexity: O(C) where C is the total length of all words
// Space Complexity: O(1) / O(U + E) where U <= 26 unique characters

export function alienOrder(words) {
    const adj = new Map();
    const inDegree = new Map();

    for (const word of words) {
        for (const ch of word) {
            if (!adj.has(ch)) adj.set(ch, new Set());
            if (!inDegree.has(ch)) inDegree.set(ch, 0);
        }
    }

    for (let i = 0; i < words.length - 1; i++) {
        const w1 = words[i];
        const w2 = words[i + 1];
        const minLen = Math.min(w1.length, w2.length);

        if (w1.length > w2.length && w1.startsWith(w2)) {
            return ""; // Invalid prefix rule
        }

        for (let j = 0; j < minLen; j++) {
            if (w1[j] !== w2[j]) {
                if (!adj.get(w1[j]).has(w2[j])) {
                    adj.get(w1[j]).add(w2[j]);
                    inDegree.set(w2[j], inDegree.get(w2[j]) + 1);
                }
                break;
            }
        }
    }

    const queue = [];
    for (const [ch, deg] of inDegree.entries()) {
        if (deg === 0) queue.push(ch);
    }

    let result = "";
    while (queue.length > 0) {
        const curr = queue.shift();
        result += curr;
        for (const neighbor of adj.get(curr)) {
            inDegree.set(neighbor, inDegree.get(neighbor) - 1);
            if (inDegree.get(neighbor) === 0) {
                queue.push(neighbor);
            }
        }
    }

    return result.length === inDegree.size ? result : "";
}
