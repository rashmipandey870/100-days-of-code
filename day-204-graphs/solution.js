// Day 204: Shortest Path to Get All Keys
// Category: Graphs / Bitmask BFS
// Time: O(M * N * 2^K) | Space: O(M * N * 2^K)

export function shortestPathAllKeys(grid) {
    const m = grid.length, n = grid[0].length;
    let startR = 0, startC = 0, allKeys = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const ch = grid[r][c];
            if (ch === '@') { startR = r; startC = c; }
            else if (ch >= 'a' && ch <= 'f') allKeys |= (1 << (ch.charCodeAt(0) - 97));
        }
    }
    const q = [[startR, startC, 0, 0]];
    const vis = new Set([`${startR},${startC},0`]);
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    let head = 0;
    while (head < q.length) {
        const [r, c, mask, dist] = q[head++];
        if (mask === allKeys) return dist;
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            const ch = grid[nr][nc];
            if (ch === '#') continue;
            if (ch >= 'A' && ch <= 'F' && !(mask & (1 << (ch.charCodeAt(0) - 65)))) continue;
            let nmask = mask;
            if (ch >= 'a' && ch <= 'f') nmask |= (1 << (ch.charCodeAt(0) - 97));
            const key = `${nr},${nc},${nmask}`;
            if (!vis.has(key)) {
                vis.add(key);
                q.push([nr, nc, nmask, dist + 1]);
            }
        }
    }
    return -1;
}
