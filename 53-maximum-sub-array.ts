function maxSubArray(nums: number[]): number {
    let currentSum = 0;
    let biggestSum = -Infinity;

    for (let i=0; i<nums.length; i++) {
        if (currentSum < 0) {
            currentSum = 0;
        }

        currentSum += nums[i];
        if (biggestSum < currentSum) {
            biggestSum = currentSum;
        }
    }

    return Math.max(currentSum, biggestSum)
};
