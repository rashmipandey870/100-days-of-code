// Day 235: Subarray Sum Equals K
// Category: Arrays / Prefix Sum
// Time: O(N) | Space: O(N)

export function subarraySum(nums, k) {
    const map = new Map([[0, 1]]);
    let sum = 0, count = 0;
    for (const x of nums) {
        sum += x;
        count += map.get(sum - k) || 0;
        map.set(sum, (map.get(sum) || 0) + 1);
    }
    return count;
}
