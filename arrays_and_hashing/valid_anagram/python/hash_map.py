# Q:242 - https://leetcode.com/problems/valid-anagram/
from typing import List
from collections import Counter

class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        
        sMap = self.__createMap(s)
        tMap = self.__createMap(t)

        for ch in tMap:
            if ch not in sMap or tMap[ch] != sMap[ch]:
                return False
        
        return True
    
    # creates a map of the string character against their frequency of occurence
    def __createMap(self, s: str) -> dict:
        map = dict()

        for ch in s:
            map[ch] = map.get(ch, 0) + 1

        return map

class Solution2:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
                return False
        
        return Counter(s) == Counter(t)
    

c = Solution2()

s1 = "anagram"
t1 = "nagaram"

s2 = "rat"
t2 = "car"

print(c.isAnagram(s1, t1))
print(c.isAnagram(s2, t2))
