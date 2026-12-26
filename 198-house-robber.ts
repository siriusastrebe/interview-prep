function rob(nums: number[]): number {
    if (nums.length < 1) { 
        return 0;
    }

    const cache: Record<number, number> = {};

    const robHouse = (nums: number[], right: number) => {
        if (cache[right] !== undefined) {
            return cache[right];
        }

        if (right === 0) {
            cache[right] = nums[0];
            return nums[0];
        }
        if (right === 1) {
            const stolen = Math.max(nums[0], nums[1]);
            cache[right] = stolen;
            return stolen;
        }
        if (right > 1) {
            const currHouse = nums[right];
            const stolen = Math.max(currHouse + robHouse(nums, right - 2), robHouse(nums, right - 1));
            cache[right] = stolen;
            return stolen;
        }
    }

    return robHouse(nums, nums.length - 1);
};
