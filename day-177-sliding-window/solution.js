// Day 177: Sliding Window Maximum
// Category: Sliding Window / Monotonic Deque
// Companies: Amazon, Google, Microsoft
// Time Complexity: O(N)
// Space Complexity: O(K)

export function maxSlidingWindow(nums, k) {
    if (!nums || nums.length === 0 || k === 0) return [];
    const deque = []; // stores indices
    const result = [];

    for (let i = 0; i < nums.length; i++) {
        // Remove indices outside current window
        while (deque.length > 0 && deque[0] < i - k + 1) {
            deque.shift();
        }
        // Maintain monotonic decreasing order
        while (deque.length > 0 && nums[deque[deque.length - 1]] < nums[i]) {
            deque.pop();
        }
        deque.push(i);

        // Window fully formed
        if (i >= k - 1) {
            result.push(nums[deque[0]]);
        }
    }
    return result;
}
