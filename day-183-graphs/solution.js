// Day 183: Course Schedule II
// Category: Graphs / Topological Sort
// Companies: Amazon, Google, Uber
// Time Complexity: O(V + E)
// Space Complexity: O(V + E)

export function findOrder(numCourses, prerequisites) {
    const inDegree = new Array(numCourses).fill(0);
    const adj = Array.from({ length: numCourses }, () => []);

    for (const [course, prereq] of prerequisites) {
        adj[prereq].push(course);
        inDegree[course]++;
    }

    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }

    const order = [];
    while (queue.length > 0) {
        const u = queue.shift();
        order.push(u);

        for (const v of adj[u]) {
            inDegree[v]--;
            if (inDegree[v] === 0) {
                queue.push(v);
            }
        }
    }

    return order.length === numCourses ? order : [];
}
