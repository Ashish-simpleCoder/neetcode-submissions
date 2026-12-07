class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        // best solution

        /**
         * Finds the length of the longest substring without repeating characters.
         *
         * Approach: Sliding Window
         *
         * - Maintain two pointers (`left` and `right`) to represent the current window.
         * - Use an array (`strs`) to store characters encountered so far.
         * - Expand the window by moving the `right` pointer.
         * - Before adding a character, check whether it already exists within
         *   the current window using `strs.includes(s[right], left)`.
         *
         * Duplicate Handling:
         * - If a duplicate character is found within the current window:
         *   - Calculate the current window length (`right - left`).
         *   - Update `maxLength` if the current window is longer.
         *   - Find the previous occurrence of the duplicate character.
         *   - Move `left` to the index immediately after that occurrence.
         *
         * Window Expansion:
         * - Add the current character to `strs`.
         * - Increment `right` to expand the window.
         *
         * Final Calculation:
         * - After traversing the string, calculate the length of the remaining
         *   window (`right - left`) and update `maxLength`.
         *
         * Example:
         * Input: "abcabcbb"
         *
         * Window progression:
         *
         * right = 0: "a"       → Window: "a"
         * right = 1: "ab"      → Window: "ab"
         * right = 2: "abc"     → Window: "abc"
         * right = 3: "abca"    → Duplicate 'a' found.
         *                         left moves to index 1.
         * right = 4: "bcab"    → Duplicate 'b' found.
         *                         left moves to index 2.
         * right = 5: "cabc"    → Duplicate 'c' found.
         *                         left moves to index 3.
         *
         * The maximum window length is 3 ("abc").
         *
         * Time Complexity: O(n²)
         * - Window traversal takes O(n).
         * - Array includes() and indexOf() can take O(n) each.
         * - Therefore, worst-case time complexity is O(n²).
         *
         * Space Complexity: O(n)
         * - The strs array stores characters encountered during traversal.
         */
        if (s.length == 0) {
            return 0;
        }

        let strs = [];
        let maxLength = 0;

        let left = 0;
        let right = 0;

        while (left <= s.length - 1 && right <= s.length - 1) {
            // console.log(strs, left, right)
            // must include start range for searching, otherwise will check the old out of bound elements from left-right range.
            //  means search withing left-right range items from array
            if (strs.includes(s[right], left)) {
                // 1-indexed calculation
                maxLength = Math.max(maxLength, right - left);
                // getting the word index and adding one to it. so picking next work right after it
                //
                left = strs.indexOf(s[right], left) + 1;
            }
            strs.push(s[right]);

            right++;
        }
        // console.log(strs, left, right)
        maxLength = Math.max(maxLength, right - left);

        return maxLength;
    }
}
