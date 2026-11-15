// Day 233: Find Peak Element
// Category: Binary Search
// Time: O(log N) | Space: O(1)

export function findPeakElement(nums) {
    let l = 0, r = nums.length - 1;
    while (l < r) {
        const m = Math.floor((l + r) / 2);
        if (nums[m] > nums[m + 1]) r = m;
        else l = m + 1;
    }
    return l;
}
