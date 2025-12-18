// Q:242 - https://leetcode.com/problems/valid-anagram/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    if (s.length !== t.length) {
        return false;
    }
    
    const newS = s.split("").sort().join("");
    const newT = t.split("").sort().join("");

    return newS === newT;
};

const s1 = "anagram"
const t1 = "nagaram"

const s2 = "rat"
const t2 = "car"

console.log(isAnagram(s1, t1))
console.log(isAnagram(s2, t2))
