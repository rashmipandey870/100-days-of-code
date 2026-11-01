// Day 200: Sudoku Solver
// Category: Backtracking / Constraint Propagation
// Companies: Microsoft, Uber, Google, Amazon
// Time Complexity: O(9^m) bounded by bitmask branch pruning
// Space Complexity: O(81) recursion stack

export function solveSudoku(board) {
    const rowMask = new Array(9).fill(0);
    const colMask = new Array(9).fill(0);
    const boxMask = new Array(9).fill(0);
    const emptyCells = [];

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (board[r][c] === '.') {
                emptyCells.push([r, c]);
            } else {
                const digit = board[r][c].charCodeAt(0) - '1'.charCodeAt(0);
                const bit = 1 << digit;
                const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
                rowMask[r] |= bit;
                colMask[c] |= bit;
                boxMask[b] |= bit;
            }
        }
    }

    function backtrack(index) {
        if (index === emptyCells.length) return true;

        const [r, c] = emptyCells[index];
        const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        const used = rowMask[r] | colMask[c] | boxMask[b];

        for (let digit = 0; digit < 9; digit++) {
            const bit = 1 << digit;
            if ((used & bit) === 0) {
                // Place digit
                board[r][c] = String(digit + 1);
                rowMask[r] |= bit;
                colMask[c] |= bit;
                boxMask[b] |= bit;

                if (backtrack(index + 1)) return true;

                // Backtrack
                board[r][c] = '.';
                rowMask[r] &= ~bit;
                colMask[c] &= ~bit;
                boxMask[b] &= ~bit;
            }
        }

        return false;
    }

    backtrack(0);
}
