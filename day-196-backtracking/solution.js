// Day 196: N-Queens II
// Category: Backtracking / Bit Manipulation
// Companies: Meta, Amazon, Microsoft
// Time Complexity: O(N!)
// Space Complexity: O(N)

export function totalNQueens(n) {
    let count = 0;

    function backtrack(row, cols, diag1, diag2) {
        if (row === n) {
            count++;
            return;
        }

        // Available spots where none of col, diag1, diag2 are set
        let available = ((1 << n) - 1) & ~(cols | diag1 | diag2);

        while (available > 0) {
            const p = available & -available; // isolate lowest set bit
            available -= p;
            backtrack(
                row + 1,
                cols | p,
                (diag1 | p) << 1,
                (diag2 | p) >> 1
            );
        }
    }

    backtrack(0, 0, 0, 0);
    return count;
}
