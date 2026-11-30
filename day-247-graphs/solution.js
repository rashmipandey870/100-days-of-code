// Day 247: Surrounded Regions Capture
// Category: Graphs / Boundary DFS
// Time: O(M * N) | Space: O(M * N)

export function solve(board) {
    const m = board.length, n = board[0].length;
    const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] !== 'O') return;
        board[r][c] = 'T';
        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
    };
    for (let r = 0; r < m; r++) { dfs(r, 0); dfs(r, n - 1); }
    for (let c = 0; c < n; c++) { dfs(0, c); dfs(m - 1, c); }
    for (let r = 0; r < m; r++)
        for (let c = 0; c < n; c++)
            board[r][c] = board[r][c] === 'T' ? 'O' : 'X';
    return board;
}
