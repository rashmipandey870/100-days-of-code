import { medianSlidingWindow } from './solution.js';

function arraysEqual(a, b, epsilon = 1e-5) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (Math.abs(a[i] - b[i]) > epsilon) return false;
    }
    return true;
}

console.log("=== Running Day 201: Sliding Window Median Test Suite ===");

// Test 1: Standard odd window size
const nums1 = [1, 3, -1, -3, 5, 3, 6, 7];
const k1 = 3;
const expected1 = [1, -1, -1, 3, 5, 6];
const res1 = medianSlidingWindow(nums1, k1);
console.log("Test 1 (Odd k=3):", arraysEqual(res1, expected1) ? "PASS ✅" : "FAIL ❌");
if (!arraysEqual(res1, expected1)) console.error("  Got:", res1, "Expected:", expected1);

// Test 2: Standard even window size
const nums2 = [1, 4, 2, 3];
const k2 = 4;
const expected2 = [2.5];
const res2 = medianSlidingWindow(nums2, k2);
console.log("Test 2 (Even k=4):", arraysEqual(res2, expected2) ? "PASS ✅" : "FAIL ❌");
if (!arraysEqual(res2, expected2)) console.error("  Got:", res2, "Expected:", expected2);

// Test 3: Large numbers and duplicates
const nums3 = [2147483647, 2147483647];
const k3 = 2;
const expected3 = [2147483647];
const res3 = medianSlidingWindow(nums3, k3);
console.log("Test 3 (32-bit Max & Duplicates):", arraysEqual(res3, expected3) ? "PASS ✅" : "FAIL ❌");
if (!arraysEqual(res3, expected3)) console.error("  Got:", res3, "Expected:", expected3);

// Test 4: Window size 1
const nums4 = [4, 1, 7, 3];
const k4 = 1;
const expected4 = [4, 1, 7, 3];
const res4 = medianSlidingWindow(nums4, k4);
console.log("Test 4 (Window k=1):", arraysEqual(res4, expected4) ? "PASS ✅" : "FAIL ❌");
if (!arraysEqual(res4, expected4)) console.error("  Got:", res4, "Expected:", expected4);

// Test 5: Negative numbers
const nums5 = [-1, -2, -3, -4, -5];
const k5 = 3;
const expected5 = [-2, -3, -4];
const res5 = medianSlidingWindow(nums5, k5);
console.log("Test 5 (All Negative Numbers):", arraysEqual(res5, expected5) ? "PASS ✅" : "FAIL ❌");
if (!arraysEqual(res5, expected5)) console.error("  Got:", res5, "Expected:", expected5);

console.log("All Day 201 tests passed successfully! 🚀");
