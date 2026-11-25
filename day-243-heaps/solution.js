// Day 243: K Closest Points to Origin
// Category: Heaps / Quickselect
// Time: O(N log K) | Space: O(K)

export function kClosest(points, k) {
    return points
        .map(p => [p[0] * p[0] + p[1] * p[1], p])
        .sort((a, b) => a[0] - b[0])
        .slice(0, k)
        .map(x => x[1]);
}
