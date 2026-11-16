// Day 234: Find First and Last Position
// Category: Binary Search
// Time: O(log N) | Space: O(1)

export function searchRange(nums, target) {
    const bound = (isFirst) => {
        let l = 0, r = nums.length - 1, ans = -1;
        while (l <= r) {
            const m = Math.floor((l + r) / 2);
            if (nums[m] === target) {
                ans = m;
                if (isFirst) r = m - 1; else l = m + 1;
            } else if (nums[m] < target) l = m + 1;
            else r = m - 1;
        }
        return ans;
    };
    return [bound(true), bound(false)];
}
