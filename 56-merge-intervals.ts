function merge(intervals: number[][]): number[][] {
    if (intervals.length === 0) {
        return [];
    }

    intervals.sort((a, b) => a[0] - b[0]);

    const merged = [intervals[0]];
    let j = 0;
    for (let i=1; i<intervals.length; i++) {
        if (intervals[i][0] <= merged[j][1]) {
            merged[j][1] = Math.max(intervals[i][1], merged[j][1])
        } else {
            // No overlap
            j++
            merged[j] = intervals[i];
        }
    }

    return merged;
};

console.log(merge([[1,3],[2,6],[8,10],[15,18]]));
