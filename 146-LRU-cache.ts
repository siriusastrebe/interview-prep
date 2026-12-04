type CacheItem = {
    key: number;
    value: number;
    next: CacheItem | undefined;
    previous: CacheItem | undefined;
}

class LRUCache {
    capacity: number;
    hashes: Record<string, CacheItem>;
    mostRecent: CacheItem | undefined;
    oldest: CacheItem | undefined;
    length: number;

    constructor(capacity: number) {
        this.capacity = capacity;
        this.hashes = {};
        this.mostRecent = undefined;
        this.oldest = undefined;
        this.length = 0;
    }

    get(key: number): number {
        const item = this.hashes[key];

        if (item === undefined) {
            return -1;
        }

        if (this.mostRecent === item) {
            return item.value; // Short circuit, mostRecent updates don't need to update its position
        }
        
        if (item.previous) {
            item.previous.next = item.next; // Previous -> X -> Next
        }

        if (item.next) {
            item.next.previous = item.previous; // Next <- X <- Previous
        }

        this.mostRecent.next = item;
        item.previous = this.mostRecent;
        this.mostRecent = item;

        if (this.oldest === item) {
            this.oldest = item.next;
        }

        return item.value;
    }

    put(key: number, value: number): void {
        const item: CacheItem = { value: value, key: key, previous: this.mostRecent, next: undefined }

        if (this.hashes[key]) {
            this.hashes[key].value = value;
            this.get(key); // Moves to the front of the list
            return;
        }

        if (this.mostRecent) {
            this.mostRecent.next = item;
        }

        if (this.oldest === undefined) {
            this.oldest = item;
        }

        this.mostRecent = item;
        this.hashes[key] = item;
        this.length++;

        if (this.length > this.capacity) {
            // Delete least recently used
            const oldest = this.oldest;
            if (oldest.next) {
                oldest.next.previous = undefined;
                this.oldest = oldest.next;
            }
            this.length--;
            delete this.hashes[oldest.key];
        }
    }
}

/**
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */
