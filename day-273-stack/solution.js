// Day 273: Evaluate Reverse Polish Notation
// Category: Stack
// Time: O(N) | Space: O(N)

export function evalRPN(tokens) {
    const st = [];
    for (const t of tokens) {
        if (t === '+' || t === '-' || t === '*' || t === '/') {
            const b = st.pop(), a = st.pop();
            if (t === '+') st.push(a + b);
            else if (t === '-') st.push(a - b);
            else if (t === '*') st.push(a * b);
            else st.push(Math.trunc(a / b));
        } else st.push(Number(t));
    }
    return st[0];
}
