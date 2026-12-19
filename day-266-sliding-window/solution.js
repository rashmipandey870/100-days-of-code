// Day 266: Permutation in String
// Category: Sliding Window
// Time: O(N) | Space: O(1)

export function checkInclusion(s1, s2) {
    if (s1.length > s2.length) return false;
    const c1 = new Array(26).fill(0), c2 = new Array(26).fill(0);
    for (let i = 0; i < s1.length; i++) {
        c1[s1.charCodeAt(i) - 97]++;
        c2[s2.charCodeAt(i) - 97]++;
    }
    const match = () => c1.every((v, i) => v === c2[i]);
    if (match()) return true;
    for (let i = s1.length; i < s2.length; i++) {
        c2[s2.charCodeAt(i) - 97]++;
        c2[s2.charCodeAt(i - s1.length) - 97]--;
        if (match()) return true;
    }
    return false;
}
