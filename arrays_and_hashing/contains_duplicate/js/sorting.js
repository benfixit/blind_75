// Q:217 - https://leetcode.com/problems/contains-duplicate/

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    const sortedNums = nums.sort();

    for (let i = 1; i < sortedNums.length; i++) {
        if (sortedNums[i - 1] === sortedNums[i]) {
            return true;
        }
    }

    return false;
};

const input1 = [1,2,3,1]
const input2 = [1,2,3,4]
const input3 = [1,1,1,3,3,4,3,2,4,2]

console.log(containsDuplicate(input1))
console.log(containsDuplicate(input2))
console.log(containsDuplicate(input3))