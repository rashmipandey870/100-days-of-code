// Day 245: Find K Pairs with Smallest Sums
// Category: Heaps
// Time: O(K log K) | Space: O(K)

export function kSmallestPairs(nums1, nums2, k) {
    const pq = [];
    for (let i = 0; i < Math.min(nums1.length, k); i++) pq.push([nums1[i] + nums2[0], i, 0]);
    const res = [];
    while (res.length < k && pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [, i, j] = pq.shift();
        res.push([nums1[i], nums2[j]]);
        if (j + 1 < nums2.length) pq.push([nums1[i] + nums2[j + 1], i, j + 1]);
    }
    return res;
}
