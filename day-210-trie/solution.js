// Day 210: Word Search II Trie Backtracking
// Category: Trie / Backtracking
// Time: O(M*N*4^L) | Space: O(W*L)

export function findWords(board, words) {
    const root = {};
    for (const w of words) {
        let node = root;
        for (const ch of w) node = node[ch] = node[ch] || {};
        node.word = w;
    }
    const res = [], m = board.length, n = board[0].length;
    function dfs(r, c, node) {
        const ch = board[r][c];
        if (!node[ch]) return;
        const next = node[ch];
        if (next.word) { res.push(next.word); next.word = null; }
        board[r][c] = '#';
        for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== '#') dfs(nr, nc, next);
        }
        board[r][c] = ch;
    }
    for (let r = 0; r < m; r++)
        for (let c = 0; c < n; c++) dfs(r, c, root);
    return res;
}
