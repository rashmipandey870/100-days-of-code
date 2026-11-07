// Day 225: Accounts Merge Union Find
// Category: Graphs / Union Find
// Time: O(N log N) | Space: O(N)

export function accountsMerge(accounts) {
    const parent = new Map();
    const owner = new Map();
    const find = x => parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x));
    for (const acc of accounts) {
        const name = acc[0];
        for (let i = 1; i < acc.length; i++) {
            if (!parent.has(acc[i])) parent.set(acc[i], acc[i]);
            owner.set(acc[i], name);
            const p1 = find(acc[1]), pi = find(acc[i]);
            if (p1 !== pi) parent.set(pi, p1);
        }
    }
    const groups = new Map();
    for (const email of parent.keys()) {
        const root = find(email);
        if (!groups.has(root)) groups.set(root, []);
        groups.get(root).push(email);
    }
    return [...groups.entries()].map(([r, emails]) => [owner.get(r), ...emails.sort()]);
}
