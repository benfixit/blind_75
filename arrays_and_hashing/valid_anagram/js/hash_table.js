// Q:242 - https://leetcode.com/problems/valid-anagram/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {    
    // gauranteed that the chars are lowercase
    const createHashTable = (str) => {
        const data = Array.from({ length: 26 }).fill(0);
        for (let i = 0; i < str.length; i++) {
            const index = str[i].charCodeAt(0) - "a".charCodeAt(0);
            data[index] += 1
        }

        return data;
    }

    const sTable = createHashTable(s);
    const tTable = createHashTable(t);

    for (let i = 0; i < sTable.length; i++) {
        if (sTable[i] !== tTable[i]) {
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