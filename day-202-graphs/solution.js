// Day 202: Course Schedule III Max Courses
// Category: Greedy / Heaps
// Time: O(N log N) | Space: O(N)

export function scheduleCourse(courses) {
    courses.sort((a, b) => a[1] - b[1]);
    const heap = [];
    let time = 0;
    for (const [dur, last] of courses) {
        time += dur;
        heap.push(dur);
        heap.sort((a, b) => b - a);
        if (time > last) {
            time -= heap.shift();
        }
    }
    return heap.length;
}
