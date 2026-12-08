// Day 255: Delete and Earn
// Category: Dynamic Programming
// Time: O(N + M) | Space: O(M)

export function deleteAndEarn(nums) {
    const max = Math.max(...nums);
    const pts = new Array(max + 1).fill(0);
    for (const x of nums) pts[x] += x;
    let prev = 0, curr = 0;
    for (const p of pts) {
        const next = Math.max(curr, prev + p);
        prev = curr; curr = next;
    }
    return curr;
}
