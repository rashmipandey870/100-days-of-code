// Day 201: Sliding Window Median (LeetCode 480 - Hard)
// Category: Heaps / Sliding Window / Design
// Companies: Google, Meta, Amazon, Microsoft
// Time Complexity: O(N log K)
// Space Complexity: O(K)

package day201;

import java.util.*;

public class Solution {
    private PriorityQueue<Long> small; // Max-Heap for lower half
    private PriorityQueue<Long> large; // Min-Heap for upper half
    private Map<Long, Integer> delayed;
    private int smallSize;
    private int largeSize;
    private int k;

    public Solution() {
        this.small = new PriorityQueue<>(Collections.reverseOrder());
        this.large = new PriorityQueue<>();
        this.delayed = new HashMap<>();
        this.smallSize = 0;
        this.largeSize = 0;
    }

    /**
     * Lazy prune elements that have been logically removed from the window.
     */
    private void prune(PriorityQueue<Long> heap) {
        while (!heap.isEmpty()) {
            long top = heap.peek();
            if (delayed.containsKey(top)) {
                int count = delayed.get(top);
                if (count == 1) {
                    delayed.remove(top);
                } else {
                    delayed.put(top, count - 1);
                }
                heap.poll();
            } else {
                break;
            }
        }
    }

    /**
     * Maintain balance condition: smallSize == largeSize OR smallSize == largeSize + 1
     */
    private void makeBalance() {
        if (smallSize > largeSize + 1) {
            large.offer(small.poll());
            smallSize--;
            largeSize++;
            prune(small);
        } else if (smallSize < largeSize) {
            small.offer(large.poll());
            smallSize++;
            largeSize--;
            prune(large);
        }
    }

    private void insert(long num) {
        if (small.isEmpty() || num <= small.peek()) {
            small.offer(num);
            smallSize++;
        } else {
            large.offer(num);
            largeSize++;
        }
        makeBalance();
    }

    private void erase(long num) {
        delayed.put(num, delayed.getOrDefault(num, 0) + 1);
        if (!small.isEmpty() && num <= small.peek()) {
            smallSize--;
            if (num == small.peek()) {
                prune(small);
            }
        } else {
            largeSize--;
            if (!large.isEmpty() && num == large.peek()) {
                prune(large);
            }
        }
        makeBalance();
    }

    private double getMedian() {
        if (k % 2 == 1) {
            return (double) small.peek();
        } else {
            return (small.peek() + large.peek()) / 2.0;
        }
    }

    public double[] medianSlidingWindow(int[] nums, int k) {
        this.k = k;
        int n = nums.length;
        if (n == 0 || k <= 0) return new double[0];
        double[] result = new double[n - k + 1];

        for (int i = 0; i < k; i++) {
            insert((long) nums[i]);
        }
        result[0] = getMedian();

        for (int i = k; i < n; i++) {
            insert((long) nums[i]);
            erase((long) nums[i - k]);
            result[i - k + 1] = getMedian();
        }

        return result;
    }

    public static void main(String[] args) {
        Solution solver = new Solution();
        int[] nums = {1, 3, -1, -3, 5, 3, 6, 7};
        double[] medians = solver.medianSlidingWindow(nums, 3);
        System.out.println("Day 201 Sliding Window Median Output: " + Arrays.toString(medians));
    }
}
