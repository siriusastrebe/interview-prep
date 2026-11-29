function maxArea(height: number[]): number {
    let left = 0;
    let right = height.length - 1;
    let biggestArea = 0;
    while (left < right) {
        const h = Math.min(height[left], height[right]);
        const w = (right - left);
        if (h * w > biggestArea) {
            biggestArea = h * w;
        }
        if (height[left] > height[right]) {
            right--;
        } else {
            left++;
        }
    }
    return biggestArea;
};
