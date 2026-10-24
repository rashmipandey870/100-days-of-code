// Day 212: Bus Routes Minimum Buses
// Category: Graphs / BFS
// Time: O(N * M) | Space: O(N * M)

export function numBusesToDestination(routes, source, target) {
    if (source === target) return 0;
    const stopToRoutes = new Map();
    for (let i = 0; i < routes.length; i++) {
        for (const s of routes[i]) {
            if (!stopToRoutes.has(s)) stopToRoutes.set(s, []);
            stopToRoutes.get(s).push(i);
        }
    }
    const visStops = new Set([source]);
    const visRoutes = new Set();
    const q = [[source, 0]];
    let head = 0;
    while (head < q.length) {
        const [stop, buses] = q[head++];
        for (const rIdx of (stopToRoutes.get(stop) || [])) {
            if (visRoutes.has(rIdx)) continue;
            visRoutes.add(rIdx);
            for (const nxt of routes[rIdx]) {
                if (nxt === target) return buses + 1;
                if (!visStops.has(nxt)) {
                    visStops.add(nxt);
                    q.push([nxt, buses + 1]);
                }
            }
        }
    }
    return -1;
}
