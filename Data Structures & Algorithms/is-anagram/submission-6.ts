class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length != t.length) {
            return false;
        }

        // store all letter-count pair in map
        const mp = new Map();

        // store first word's all letter frequencies
        for (let i = 0; i < s.length; i++) {
            if (mp.has(s[i])) {
                mp.set(s[i], mp.get(s[i]) + 1);
            } else {
                mp.set(s[i], 1);
            }
        }

        for (let i = 0; i < s.length; i++) {
            if (mp.has(t[i])) {
                mp.set(t[i], mp.get(t[i]) - 1);
            } else {
                mp.set(t[i], 1);
            }
        }

        const countResult = [...mp.values()];
       
        // all counts should be zero if matched all character with s and t
        for (let i = 0; i < countResult.length; i++) {
            if (countResult[i] != 0) {
                return false;
            }
        }

        return true;
    }
}
