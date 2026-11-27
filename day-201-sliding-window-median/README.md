# Day 201: Sliding Window Median

## Category
Heaps / Sliding Window / Design Pattern

## Difficulty
Hard (LeetCode 480)

## Target Companies
Google, Meta, Amazon, Microsoft, Uber

## Complexity Analysis
- **Time Complexity:** `O(N log K)` where `N` is the number of elements and `K` is the window size. Each insertion, deletion, and rebalancing takes `O(log K)` time.
- **Space Complexity:** `O(K)` auxiliary space to maintain the dual heaps and the delayed hash map for pending lazy deletions.

---

## Problem Description
Median is the middle value in an ordered integer list. If the size of the list is even, there is no single middle value. So the median is the mean of the two middle values.

For example, for `arr = [2, 3, 4]`, the median is `3`.  
For `arr = [1, 2, 3, 4]`, the median is `(2 + 3) / 2 = 2.5`.

Given an integer array `nums` and an integer `k`, there is a sliding window of size `k` which is moving from the very left of the array to the very right. You can only see the `k` numbers in the window. Each time the sliding window moves right by one position.

Return the median array for each window in the original array. Answers within `10^-5` of the actual value are accepted.

---

## Algorithmic Architecture: Dual Heaps + Lazy Deletion

A naive approach sorting each window takes `O(N · K log K)`, which leads to Time Limit Exceeded (TLE) for large inputs.

### 1. Dual Heaps Invariants
We divide the current window into two halves:
- **`small` (Max-Heap):** Holds the lower $\lceil K / 2 \rceil$ elements. Its root is the maximum of the lower half.
- **`large` (Min-Heap):** Holds the upper $\lfloor K / 2 \rfloor$ elements. Its root is the minimum of the upper half.

**Invariants maintained:**
1. $\text{smallSize} = \text{largeSize}$ (when $K$ is even) or $\text{smallSize} = \text{largeSize} + 1$ (when $K$ is odd).
2. Every element in `small` $\le$ every element in `large`.

### 2. Lazy Deletion (O(log K) Amortized)
Standard binary heaps do not support arbitrary element deletion in $O(\log K)$ without an expensive $O(K)$ array traversal.
To maintain strict $O(\log K)$ efficiency:
- When an outgoing element `nums[i - k]` slides out of the window, record its count in a hash map: `delayed[num]++`.
- Track active logical sizes (`smallSize` and `largeSize`) immediately.
- Whenever the top element of either heap is encountered with pending deletions (`delayed[top] > 0`), **prune** it from the heap in $O(\log K)$ and decrement its pending count.

---

## Mastered Patterns
- Two-Heap Median Maintenance
- Hash Map Lazy Removal in Priority Queues
- Overflow prevention using 64-bit precision
