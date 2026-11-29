// Day 246: Pacific Atlantic Water Flow
// Category: Graphs / Multi-Source DFS
// Time: O(M * N) | Space: O(M * N)

export function pacificAtlantic(heights) {
    const m = heights.length, n = heights[0].length;
    const pac = Array.from({ length: m }, () => new Array(n).fill(false));
    const atl = Array.from({ length: m }, () => new Array(n).fill(false));
    const dfs = (r, c, vis, prev) => {
        if (r < 0 || r >= m || c < 0 || c >= n || vis[r][c] || heights[r][c] < prev) return;
        vis[r][c] = true;
        for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) dfs(r + dr, c + dc, vis, heights[r][c]);
    };
    for (let r = 0; r < m; r++) { dfs(r, 0, pac, -1); dfs(r, n - 1, atl, -1); }
    for (let c = 0; c < n; c++) { dfs(0, c, pac, -1); dfs(m - 1, c, atl, -1); }
    const res = [];
    for (let r = 0; r < m; r++)
        for (let c = 0; c < n; c++) if (pac[r][c] && atl[r][c]) res.push([r, c]);
    return res;
}
