function climbStairs(n: number): number {
    const cache: Record<number, number> = {
        1: 1,  // Take 1 step
        2: 2,  // Take 1 + 1 steps or 2 steps
    };

    const step = (n: number) => {
        if (cache[n] !== undefined) {
            return cache[n];
        }

        if (n > 2) {
            const step1 = step(n - 1) // take one step first
            const step2 = step(n - 2) // take two steps first
            cache[n] = step1 + step2;
            return step1 + step2;
        }
    }

    // n = 3: 1 + 1 + 1, 2 + 1, 1 + 2  = 3
    // n = 4: 1 + 1 + 1 + 1, 2 + 1 + 1, 1 + 2 + 1, 1 + 1 + 2, 2 + 2  = 5

    return step(n);
}
