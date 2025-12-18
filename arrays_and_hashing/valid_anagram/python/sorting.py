# Q:242 - https://leetcode.com/problems/valid-anagram/
from typing import List

class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
                return False
        
        return sorted(s) == sorted(t)
    

c = Solution()

s1 = "anagram"
t1 = "nagaram"

s2 = "rat"
t2 = "car"

print(c.isAnagram(s1, t1))
print(c.isAnagram(s2, t2))
