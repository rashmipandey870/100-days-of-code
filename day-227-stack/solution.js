// Day 227: Remove K Digits Monotonic Stack
// Category: Stack / Greedy
// Time: O(N) | Space: O(N)

export function removeKdigits(num, k) {
    const st = [];
    for (const ch of num) {
        while (k > 0 && st.length && st[st.length - 1] > ch) { st.pop(); k--; }
        st.push(ch);
    }
    while (k > 0) { st.pop(); k--; }
    const res = st.join('').replace(/^0+/, '');
    return res || '0';
}
