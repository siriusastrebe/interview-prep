function topKFrequent(nums: number[], k: number): number[] {
    if (nums.length === 0) {
        return [];
    }
    const frequencies: Record<number, number> = {}

    for (let i=0; i<nums.length; i++) {
        const val = nums[i];
        if (frequencies[val] === undefined) {
            frequencies[val] = 1
        } else {
            frequencies[val]++;
        }
    }

    const counts = Object.values(frequencies).map(Number);
    const topCounts = counts.sort((a, b) => Number(b) - Number(a)).slice(0, k);

    return Object.keys(frequencies).filter(val => topCounts.find(count => count === frequencies[val])).map(Number);
};
