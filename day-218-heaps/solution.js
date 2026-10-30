// Day 218: IPO Maximize Capital
// Category: Heaps / Greedy
// Time: O(N log N) | Space: O(N)

export function findMaximizedCapital(k, w, profits, capital) {
    const projects = capital.map((c, i) => [c, profits[i]]).sort((a, b) => a[0] - b[0]);
    const maxHeap = [];
    let idx = 0;
    for (let step = 0; step < k; step++) {
        while (idx < projects.length && projects[idx][0] <= w) {
            maxHeap.push(projects[idx][1]);
            maxHeap.sort((a, b) => b - a);
            idx++;
        }
        if (maxHeap.length === 0) break;
        w += maxHeap.shift();
    }
    return w;
}
