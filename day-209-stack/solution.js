// Day 209: Basic Calculator II Expression
// Category: Stack
// Time: O(N) | Space: O(N)

export function calculate(s) {
    const stack = [];
    let num = 0, op = '+';
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch >= '0' && ch <= '9') num = num * 10 + Number(ch);
        if ((ch !== ' ' && isNaN(ch)) || i === s.length - 1) {
            if (op === '+') stack.push(num);
            else if (op === '-') stack.push(-num);
            else if (op === '*') stack.push(stack.pop() * num);
            else if (op === '/') stack.push(Math.trunc(stack.pop() / num));
            op = ch;
            num = 0;
        }
    }
    return stack.reduce((a, b) => a + b, 0);
}
