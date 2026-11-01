// Day 194: Range Sum Query 2D - Mutable
// Category: Binary Indexed Tree (Fenwick Tree)
// Companies: Google, Microsoft
// Time Complexity: O(log M * log N) per query and update
// Space Complexity: O(M * N)

export class NumMatrix {
    constructor(matrix) {
        if (!matrix || matrix.length === 0) return;
        this.m = matrix.length;
        this.n = matrix[0].length;
        this.nums = Array.from({ length: this.m }, () => new Array(this.n).fill(0));
        this.tree = Array.from({ length: this.m + 1 }, () => new Array(this.n + 1).fill(0));

        for (let i = 0; i < this.m; i++) {
            for (let j = 0; j < this.n; j++) {
                this.update(i, j, matrix[i][j]);
            }
        }
    }

    update(row, col, val) {
        const diff = val - this.nums[row][col];
        this.nums[row][col] = val;

        for (let i = row + 1; i <= this.m; i += i & -i) {
            for (let j = col + 1; j <= this.n; j += j & -j) {
                this.tree[i][j] += diff;
            }
        }
    }

    _query(row, col) {
        let sum = 0;
        for (let i = row; i > 0; i -= i & -i) {
            for (let j = col; j > 0; j -= j & -j) {
                sum += this.tree[i][j];
            }
        }
        return sum;
    }

    sumRegion(row1, col1, row2, col2) {
        return this._query(row2 + 1, col2 + 1)
             - this._query(row1, col2 + 1)
             - this._query(row2 + 1, col1)
             + this._query(row1, col1);
    }
}
