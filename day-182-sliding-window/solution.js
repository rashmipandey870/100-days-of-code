// Day 182: Minimum Window Substring
// Category: Sliding Window / Two Pointers
// Companies: Meta, Amazon, Google, Microsoft
// Time Complexity: O(M + N) where M = s.length, N = t.length
// Space Complexity: O(K) where K is unique character count

export function minWindow(s, t) {
    if (!s || !t || s.length < t.length) return "";

    const need = new Map();
    for (const c of t) {
        need.set(c, (need.get(c) || 0) + 1);
    }

    const window = new Map();
    let have = 0;
    const required = need.size;

    let res = [-1, -1];
    let resLen = Infinity;
    let l = 0;

    for (let r = 0; r < s.length; r++) {
        const c = s[r];
        if (need.has(c)) {
            window.set(c, (window.get(c) || 0) + 1);
            if (window.get(c) === need.get(c)) {
                have++;
            }
        }

        while (have === required) {
            if (r - l + 1 < resLen) {
                res = [l, r];
                resLen = r - l + 1;
            }

            const leftChar = s[l];
            if (need.has(leftChar)) {
                window.set(leftChar, window.get(leftChar) - 1);
                if (window.get(leftChar) < need.get(leftChar)) {
                    have--;
                }
            }
            l++;
        }
    }

    return resLen === Infinity ? "" : s.substring(res[0], res[1] + 1);
}
