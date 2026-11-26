function containsDuplicate(nums: number[]): boolean {
    const seen: Record<number, boolean> = {};
    for (let i=0; i<nums.length; i++) {
        if (seen[nums[i]]) {
            return true;
        } else {
            seen[nums[i]] = true;
        }
    }
    return false;
};
