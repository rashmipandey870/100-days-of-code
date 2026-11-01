// Day 193: Frog Jump
// Category: Dynamic Programming / Hash Map
// Companies: Google, Amazon, Meta
// Time Complexity: O(N^2)
// Space Complexity: O(N^2)

export function canCross(stones) {
    const stoneSet = new Map();
    for (const s of stones) {
        stoneSet.set(s, new Set());
    }
    stoneSet.get(0).add(0);

    for (const stone of stones) {
        for (const jump of stoneSet.get(stone)) {
            for (const step of [jump - 1, jump, jump + 1]) {
                if (step > 0 && stoneSet.has(stone + step)) {
                    stoneSet.get(stone + step).add(step);
                }
            }
        }
    }

    return stoneSet.get(stones[stones.length - 1]).size > 0;
}
