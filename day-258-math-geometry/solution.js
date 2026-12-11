// Day 258: Set Matrix Zeroes In-Place
// Category: Math & Geometry
// Time: O(M * N) | Space: O(1)

export function setZeroes(matrix) {
    const m = matrix.length, n = matrix[0].length;
    let col0 = false;
    for (let r = 0; r < m; r++) {
        if (matrix[r][0] === 0) col0 = true;
        for (let c = 1; c < n; c++) {
            if (matrix[r][c] === 0) matrix[r][0] = matrix[0][c] = 0;
        }
    }
    for (let r = m - 1; r >= 0; r--) {
        for (let c = n - 1; c >= 1; c--) {
            if (matrix[r][0] === 0 || matrix[0][c] === 0) matrix[r][c] = 0;
        }
        if (col0) matrix[r][0] = 0;
    }
    return matrix;
}
