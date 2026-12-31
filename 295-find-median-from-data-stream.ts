class MedianFinder {
    values: number[];

    constructor() {
        this.values = [];    
    }

    addNum(num: number): void {
        const newIndex = binarySearch(this.values, num)
        this.values.splice(newIndex, 0, num);
    }

    findMedian(): number {
        if (this.values.length > 0) {
            if (this.values.length % 2 === 0) {
                const middle = this.values.length / 2;
                return (this.values[middle - 1] + this.values[middle]) / 2;
            } else {
                const middle = Math.floor(this.values.length / 2);
                return this.values[middle];
            }
        }
    }
}

function binarySearch(arr: number[], target: number) {
    let left = 0;
    let right = arr.length;

    while (left < right) {
        const middle = Math.floor((left + right) / 2);
        if (arr[middle] < target) {
            left = middle + 1;
        } else {
            right = middle;
        }
    }
    return left;
}

/**
 * Your MedianFinder object will be instantiated and called as such:
 * var obj = new MedianFinder()
 * obj.addNum(num)
 * var param_2 = obj.findMedian()
 */
