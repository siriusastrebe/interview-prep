function maxProfit(prices: number[]): number {
    if (prices.length === 0) { return 0; }

    let currentMax = prices[0];
    let currentMin = prices[0];

    let biggestMax = prices[0];
    let biggestMin = prices[0];

    for (let i=0; i<prices.length; i++) {
        if (prices[i] < currentMin) {
            if (currentMax - currentMin > biggestMax - biggestMin) {
                biggestMax = currentMax;
                biggestMin = currentMin;
            }

            currentMax = prices[i];
            currentMin = prices[i];
        }

        if (prices[i] > currentMax) {
            currentMax = prices[i];
        }
    }

    return Math.max(biggestMax - biggestMin, currentMax - currentMin);
};

console.log(maxProfit([4,7,2,1]));
