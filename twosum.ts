// 1. Two Sum: Find two indices whose values add up to a target.
const a: number[] = [1, 2, 3, 4, 5, 6, 7, 8]

function twoSum(target: number, list: number[]) {
  const byValue: Record<number, number> = {}
  for (let i=0; i<list.length; i++) {
    const value = list[i];
    if (byValue[String(target - value)] !== undefined) {
      return [byValue[target - value], i]
    } else {
      byValue[value] = i;
    }
  }
}

let nums = [2, 7, 11, 15], target = 9;
console.log(nums, target, twoSum(target, nums))

nums = [3, 2, 4], target = 6
console.log(nums, target, twoSum(target, nums))

nums = [3, 3], target = 6
console.log(nums, target, twoSum(target, nums))

nums = [-3, 4, 3, 90], target = 0
console.log(nums, target, twoSum(target, nums))
