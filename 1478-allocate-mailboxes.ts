/**
 * @param {number[]} houses
 * @param {number} k
 * @return {number}
 */
var minDistance = function(houses, k, recursionLevel = 0, seen = {}, left = 0, right = houses.length) {
  if (recursionLevel === 0) {
    houses = houses.sort((a, b) => a - b);
  }

  if (k === right - left) {
    return 0;
  }

  if (k === 1) {
    const median = houses[Math.floor((left + right) / 2)];
    return houses.slice(left, right).reduce((acc, house) => acc + Math.abs(house - median), 0);
  }

  if (k >= 2) {
    let curMin = Infinity;
    for (let i=left+k-1; i<right; i++) {
      const leftKey = `0-${i}-${k-1}`
      const leftDistance = seen[leftKey] ?? minDistance(houses, k - 1, recursionLevel + 1, seen, 0, i);
      seen[leftKey] = leftDistance;

      const rightDistance = minDistance(houses, 1, recursionLevel + 1, seen, i, right);

      if (leftDistance + rightDistance < curMin) {
        curMin = leftDistance + rightDistance;
      }
    }
    return curMin;
  }
};


console.log( minDistance([1,4,8,10,20], 3) );

console.log(minDistance([2,3,5,12,18], 2));
