function maxSlidingWindow(nums: number[], k: number): number[] {
    const results: number[] = [];
    const windowMax: number[] = [];

    let head: number = 0; // To avoid shift() O(n) operations

    for (let i=0; i<nums.length; i++) {
        if (head < windowMax.length && windowMax[head] <= i - k) {
            head++;
        }

        while (head < windowMax.length && nums[windowMax[windowMax.length - 1]] <= nums[i]) {
            windowMax.pop(); // Remove all items that are less than the current max, since they'll never be max of this or subsequent windows
        }

        windowMax.push(i);

        if (i >= k - 1) {
            results.push(nums[windowMax[head]]);
        }
    }

    return results;
};
