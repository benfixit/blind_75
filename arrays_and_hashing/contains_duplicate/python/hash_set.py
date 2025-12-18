# Q:217 - https://leetcode.com/problems/contains-duplicate/
from typing import List

class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        num_set = set()
        for num in nums:
            if num in num_set:
                return True
            num_set.add(num)

        return False
    

c = Solution()

input1 = [1,2,3,1]
input2 = [1,2,3,4]
input3 = [1,1,1,3,3,4,3,2,4,2]

print(c.containsDuplicate(input1))
print(c.containsDuplicate(input2))
print(c.containsDuplicate(input3))
