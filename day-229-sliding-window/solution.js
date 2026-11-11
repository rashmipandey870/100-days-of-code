// Day 229: Minimum Size Subarray Sum
// Category: Sliding Window
// Time: O(N) | Space: O(1)

export function minSubArrayLen(target, nums) {
    let l = 0, sum = 0, ans = Infinity;
    for (let r = 0; r < nums.length; r++) {
        sum += nums[r];
        while (sum >= target) {
            ans = Math.min(ans, r - l + 1);
            sum -= nums[l++];
        }
    }
    return ans === Infinity ? 0 : ans;
}
