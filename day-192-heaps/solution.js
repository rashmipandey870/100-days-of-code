// Day 192: Trapping Rain Water II
// Category: Heaps / Graph Expansion
// Companies: Google, Microsoft
// Time Complexity: O(M * N log(M * N))
// Space Complexity: O(M * N)

export function trapRainWater(heightMap) {
    if (!heightMap || heightMap.length < 3 || heightMap[0].length < 3) return 0;

    const m = heightMap.length;
    const n = heightMap[0].length;
    const visited = Array.from({ length: m }, () => new Array(n).fill(false));
    const pq = []; // Min-heap: [height, r, c]

    function push(h, r, c) {
        pq.push([h, r, c]);
        let idx = pq.length - 1;
        while (idx > 0) {
            const p = Math.floor((idx - 1) / 2);
            if (pq[p][0] > pq[idx][0]) {
                const tmp = pq[p];
                pq[p] = pq[idx];
                pq[idx] = tmp;
                idx = p;
            } else break;
        }
    }

    function pop() {
        if (pq.length === 1) return pq.pop();
        const top = pq[0];
        pq[0] = pq.pop();
        let idx = 0;
        while (idx * 2 + 1 < pq.length) {
            let left = idx * 2 + 1;
            let right = idx * 2 + 2;
            let smallest = left;
            if (right < pq.length && pq[right][0] < pq[left][0]) smallest = right;
            if (pq[smallest][0] < pq[idx][0]) {
                const tmp = pq[smallest];
                pq[smallest] = pq[idx];
                pq[idx] = tmp;
                idx = smallest;
            } else break;
        }
        return top;
    }

    // Push boundary cells
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (i === 0 || i === m - 1 || j === 0 || j === n - 1) {
                push(heightMap[i][j], i, j);
                visited[i][j] = true;
            }
        }
    }

    let water = 0;
    const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];

    while (pq.length > 0) {
        const [h, r, c] = pop();

        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !visited[nr][nc]) {
                visited[nr][nc] = true;
                water += Math.max(0, h - heightMap[nr][nc]);
                push(Math.max(h, heightMap[nr][nc]), nr, nc);
            }
        }
    }

    return water;
}
