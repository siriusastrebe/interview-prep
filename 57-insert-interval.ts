function insert(intervals: number[][], newInterval: number[]): number[][] {
    const starts = intervals.map(i => i[0]);
    const ends = intervals.map(i => i[1]);

    if (intervals.length === 0) {
        return [newInterval];
    }

    const overlapLeft = binarySearch(ends, newInterval[0]);
    if (overlapLeft === intervals.length) {
        intervals.push(newInterval);
        return intervals;
    }

    const overlapRight = binarySearch(starts, newInterval[1]);
    const overlapsRight = overlapRight < intervals.length && intervals[overlapRight][0] <= newInterval[1];


    const finalInterval = [
        overlapLeft < overlapRight + Number(overlapsRight)
            ? Math.min(newInterval[0], intervals[overlapLeft][0]) 
            : newInterval[0],
        overlapRight + Number(overlapsRight) > overlapLeft
            ? Math.max(newInterval[1], intervals[overlapRight + Number(overlapsRight) - 1][1])
            : newInterval[1]
    ];

    intervals.splice(overlapLeft, overlapRight - overlapLeft + Number(overlapsRight), finalInterval)

    return intervals;
};

function intervalsOverlap(left: number[], right: number[]): boolean {
    // left contains right
    if (left[0] <= right[0] && left[1] >= right[1]) {
        return true;
    }
    // right contains left
    if (left[0] >= right[0] && left[1] <= right[1]) {
        return true;
    }

    // left starts left of right
    if (left[0] <= right[0] && left[1] >= right[0]) {
        return true
    }

    // Right starts left of left
    if (right[0] <= left[0] && right[1] >= left[0]) {
        return true;
    }

    return false;
}

function binarySearch(nums: number[], target: number) {
    let left = 0;
    let right = nums.length;  // return value can be nums.length

    while (left < right) {
        const middle = Math.floor((left + right) / 2);
        if (nums[middle] < target) {
            left = middle + 1;
        } else {
            right = middle; // nums[right] could equal nums[middle]
        }
    }

    return left;
}
