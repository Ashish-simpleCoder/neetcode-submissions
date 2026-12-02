class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        let map = {
            "}": "{",
            ")": "(",
            "]": "[",
        };

        const stack = [];
        for (let i = 0; i < s.length; i++) {
            const char = s[i];
            if (char in map) {
                // if last inserted char is matched with closing pair
                if (stack.at(-1) == map[char]) {
                    stack.pop();
                } else {
                    return false;
                }
            } else {
                stack.push(char);
            }
        }
        if (stack.length == 0) {
            return true;
        }
        return false;
    }
}
