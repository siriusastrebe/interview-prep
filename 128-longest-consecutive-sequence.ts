function longestConsecutive(nums: number[]): number {
    if (nums.length === 0) {
        return 0;
    }

    const map = new Map<number, boolean>();
    let left: number = 0
    let right: number = 0;
    let bestLeft: number | null = null;
    let bestRight: number | null = null;

    for (let i=0; i<nums.length; i++) {
        map.set(nums[i], false);
    }

    console.log('key', map.keys());


    for (const key of map.keys()) { 
        if (map.get(key) === false) {
            map.set(key, true);
            left = key;
            right = key;
            console.log('key', key, map.get(key));

            while (map.has(left - 1) === true) {
                console.log('left', left);
                left--;
                map.set(left, true);

            }

            while (map.has(right + 1) === true) {
                console.log('right', right);
                right++;
                map.set(right, true);
            }
        }

        if (bestLeft === undefined || right - left > bestRight - bestLeft) {
            bestRight = right;
            bestLeft = left;
        }
    }
    return bestRight - bestLeft + 1;
};
