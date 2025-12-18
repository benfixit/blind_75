// Q:217 - https://leetcode.com/problems/contains-duplicate/

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] === nums[j]) {
                return true;
            }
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