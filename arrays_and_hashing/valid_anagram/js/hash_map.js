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

    const createFreqMap = (str) => {
        const data = {};
        for (let i = 0; i < str.length; i++) {
            const ch = str[i];
            if (!data.hasOwnProperty(ch)) {
                data[ch] = 0;
            }

            data[ch] += 1
        }

        return data;
    }

    const sMap = createFreqMap(s);
    const tMap = createFreqMap(t);

    for (let ch in sMap) {
        if (sMap[ch] !== tMap[ch]) {
            return false;
        }
    }

    return true;
};

const s1 = "anagram"
const t1 = "nagaram"

const s2 = "rat"
const t2 = "car"

console.log(isAnagram(s1, t1))
console.log(isAnagram(s2, t2))