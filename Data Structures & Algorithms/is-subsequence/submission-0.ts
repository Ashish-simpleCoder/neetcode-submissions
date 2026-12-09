class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s: string, t: string): boolean {
        // solution 1
        /**
         * Checks whether string `s` is a subsequence of string `t`.
         *
         * A subsequence means all characters of `s` must appear in `t`
         * in the same relative order, but they don't need to be consecutive.
         *
         * Approach: Two Pointers
         * - `first` tracks the current character in `s`.
         * - `second` traverses through `t`.
         *
         * Logic:
         * - If both characters match, move both pointers forward.
         * - If they don't match, move only `second` to find the next
         *   possible matching character.
         * - If `first` reaches the end of `s`, all characters were matched.
         *
         * Example 1:
         * s = "abc", t = "ahbgdc"
         * - 'a' matches 'a'
         * - 'b' matches 'b' after skipping 'h'
         * - 'c' matches 'c' after skipping 'g' and 'd'
         * Output: true
         *
         * Example 2:
         * s = "axc", t = "ahbgdc"
         * - 'a' matches 'a'
         * - 'x' is never found in 't'
         * - Not all characters of 's' can be matched.
         * Output: false
         *
         * @param {string} s - The string to check as a subsequence.
         * @param {string} t - The string in which to search.
         * @returns {boolean} True if `s` is a subsequence of `t`, otherwise false.
         *
         * Time Complexity: O(n), where n is the length of `t`.
         * Space Complexity: O(1), using only two pointers.
         */
        let first = 0,
            second = 0;

        while (second < t.length) {
            if (s[first] == t[second]) {
                first++;
                second++;
            } else {
                second++;
            }
        }

        if (first == s.length) {
            return true;
        }
        return false;
    }
}
