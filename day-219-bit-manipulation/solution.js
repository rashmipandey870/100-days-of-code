// Day 219: Single Number III Two Uniques
// Category: Bit Manipulation
// Time: O(N) | Space: O(1)

export function singleNumber(nums) {
    let xor = 0;
    for (const x of nums) xor ^= x;
    const diff = xor & -xor;
    let a = 0, b = 0;
    for (const x of nums) {
        if (x & diff) a ^= x;
        else b ^= x;
    }
    return [a, b];
}
