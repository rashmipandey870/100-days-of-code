// Day 195: Count of Smaller Numbers After Self
// Category: Divide and Conquer / Merge Sort
// Companies: Google, Microsoft
// Time Complexity: O(N log N)
// Space Complexity: O(N)

export function countSmaller(nums) {
    const n = nums.length;
    const count = new Array(n).fill(0);
    const indices = nums.map((v, i) => i);

    function mergeSort(left, right) {
        if (left >= right) return;
        const mid = Math.floor((left + right) / 2);
        mergeSort(left, mid);
        mergeSort(mid + 1, right);

        const temp = [];
        let i = left;
        let j = mid + 1;
        let rightCounter = 0;

        while (i <= mid && j <= right) {
            if (nums[indices[j]] < nums[indices[i]]) {
                rightCounter++;
                temp.push(indices[j++]);
            } else {
                count[indices[i]] += rightCounter;
                temp.push(indices[i++]);
            }
        }

        while (i <= mid) {
            count[indices[i]] += rightCounter;
            temp.push(indices[i++]);
        }

        while (j <= right) {
            temp.push(indices[j++]);
        }

        for (let k = left; k <= right; k++) {
            indices[k] = temp[k - left];
        }
    }

    mergeSort(0, n - 1);
    return count;
}
