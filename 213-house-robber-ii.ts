function rob(nums: number[]): number {
    const cache: Record<string, number> = {};

    if (nums.length === 0) {
        return 0;
    }

    const robHouse = (nums: number[], left: number, right: number) => {
        const key = `${left}-${right}`;
        if (cache[key] !== undefined) {
            return cache[key];
        }
        
        if (left > right) {
            return 0;
        } else if (right === left) {
            cache[key] = nums[left];
            return nums[left];
        } else if (right - left === 1) {
            const max = Math.max(nums[left], nums[right]);
            cache[key] = max;
            return max;
        } else {
           const current = nums[right];
           const endHouse = right === nums.length - 1;
           const stolen = Math.max(current + robHouse(nums, endHouse ? 1 : left, right - 2), robHouse(nums, left, right - 1));
           cache[key] = stolen;
           return stolen; 
        }
    }

    return robHouse(nums, 0, nums.length - 1);
};
