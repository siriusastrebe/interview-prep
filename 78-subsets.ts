function subsets(nums: number[]): number[][] {
    if (nums.length === 0) {
        return [];    
    }

    const powersets = [[]];
    for (let i=0; i<nums.length; i++) {
        powersets.push(...powersets.map(p => [...p, nums[i]]));
    }

    return powersets;
};

console.log(subsets([0, 1, 2]));
console.log(subsets([1, 2, 3, 4]));
