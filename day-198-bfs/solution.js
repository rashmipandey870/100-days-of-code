// Day 198: Remove Invalid Parentheses
// Category: Breadth-First Search / Pruning
// Companies: Meta, Google, Amazon
// Time Complexity: O(2^N)
// Space Complexity: O(2^N)

function isValid(str) {
    let count = 0;
    for (const c of str) {
        if (c === '(') count++;
        else if (c === ')') {
            count--;
            if (count < 0) return false;
        }
    }
    return count === 0;
}

export function removeInvalidParentheses(s) {
    const result = [];
    const visited = new Set([s]);
    const queue = [s];
    let foundValidLevel = false;

    while (queue.length > 0) {
        const curr = queue.shift();

        if (isValid(curr)) {
            result.push(curr);
            foundValidLevel = true;
        }

        if (foundValidLevel) continue;

        for (let i = 0; i < curr.length; i++) {
            if (curr[i] !== '(' && curr[i] !== ')') continue;
            const next = curr.slice(0, i) + curr.slice(i + 1);

            if (!visited.has(next)) {
                visited.add(next);
                queue.push(next);
            }
        }
    }

    return result.length === 0 ? [""] : result;
}
