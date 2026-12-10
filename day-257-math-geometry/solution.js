// Day 257: Spiral Matrix Traversal
// Category: Math & Geometry
// Time: O(M * N) | Space: O(1)

export function spiralOrder(matrix) {
    const res = [];
    let top = 0, bot = matrix.length - 1, left = 0, right = matrix[0].length - 1;
    while (top <= bot && left <= right) {
        for (let c = left; c <= right; c++) res.push(matrix[top][c]);
        top++;
        for (let r = top; r <= bot; r++) res.push(matrix[r][right]);
        right--;
        if (top <= bot) { for (let c = right; c >= left; c--) res.push(matrix[bot][c]); bot--; }
        if (left <= right) { for (let r = bot; r >= top; r--) res.push(matrix[r][left]); left++; }
    }
    return res;
}
