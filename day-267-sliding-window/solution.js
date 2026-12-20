// Day 267: Find All Anagrams in a String
// Category: Sliding Window
// Time: O(N) | Space: O(1)

export function findAnagrams(s, p) {
    const res = [];
    if (p.length > s.length) return res;
    const cp = new Array(26).fill(0), cs = new Array(26).fill(0);
    for (let i = 0; i < p.length; i++) { cp[p.charCodeAt(i)-97]++; cs[s.charCodeAt(i)-97]++; }
    const eq = () => cp.every((v, i) => v === cs[i]);
    if (eq()) res.push(0);
    for (let i = p.length; i < s.length; i++) {
        cs[s.charCodeAt(i) - 97]++;
        cs[s.charCodeAt(i - p.length) - 97]--;
        if (eq()) res.push(i - p.length + 1);
    }
    return res;
}
