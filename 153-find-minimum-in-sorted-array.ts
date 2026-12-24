function findMin(nums: number[]): number {
    let left = 0;
    let right = nums.length - 1;
    let middle = Math.floor((left + right) / 2);

    if (nums.length === 1) {
        return nums[0]
    }

    if (nums[left] < nums[right]) {
        return nums[left] // The array is not rotated
    }

    while (right - left > 0) {
        if (nums[left] > nums[middle]) {
            // The start of rotation is in between left and middle
            if (middle - left === 1) {
                return nums[middle]
            }
            right = middle;
            middle = Math.floor((left + right) / 2);
        } else if (nums[middle] > nums[right]) {
            // the start of the rotation is between middle and right
            if (right - middle === 1) {
                return nums[right]
            }
            left = middle;
            middle = Math.floor((left + right) / 2);
        } else {
            // It's all equal
            return nums[middle];
        }
    }
};


// Official solution
function findMin(nums: number[]): number {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (nums[mid] > nums[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }

    return nums[left];
};
