class RecentCounter {
    timestamps: number[];
    windowSize: number;

    constructor(windowSize: number = 3000) {
        this.timestamps = [];
        this.windowSize = windowSize;
    }

    ping(t: number): number {
        const i = this.binarySearch(t - this.windowSize);
        this.timestamps = [...this.timestamps.slice(i), t]
        return this.timestamps.length;
    }

    binarySearch(t: number, left?: number, right?: number) {
        if (this.timestamps.length === 0) {
            return 0;
        }

        if (left === undefined) {
            left = 0;
        }
        if (right === undefined) {
            right = this.timestamps.length - 1;
        }

        if (left > right) {
            return left;
        }

        const target = Math.floor((left + right) / 2);

        if (this.timestamps[target] === t) {
            return target;
        } else if (this.timestamps[target] > t) {
            return this.binarySearch(t, left, target - 1);
        } else {
            return this.binarySearch(t, target + 1, right);
        }
    }
}

/**
 * Your RecentCounter object will be instantiated and called as such:
 * var obj = new RecentCounter()
 * var param_1 = obj.ping(t)
 */
