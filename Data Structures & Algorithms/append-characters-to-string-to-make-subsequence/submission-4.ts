class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    appendCharacters(s: string, t: string): number {
        // solution 1 - two pointer approach
        // if j for t is reached to end while iterating, means t is already subsequence of s
        // if i for s is reached to end and t is not, then need to add j to t.length part of t into end of s

        /**
         * Returns the minimum number of characters that need to be appended to the end
         * of string `s` to make `t` a subsequence of `s`.
         *
         * Uses a two-pointer approach:
         * - `i` traverses string `s`.
         * - `j` traverses string `t`.
         *
         * While iterating through `s`, compare the current characters:
         * - If s[i] === t[j], both pointers move forward because a matching character
         *   has been found.
         * - Otherwise, only `i` moves forward to search for the next matching character
         *   in `s`.
         *
         * After the iteration:
         * - If `j` reaches the end of `t`, it means all characters of `t` were found
         *   in `s` in the correct order. Therefore, no characters need to be appended.
         * - Otherwise, the remaining characters in `t` (from index `j` onward) must
         *   be appended to the end of `s`.
         *
         * @param {string} s - The original string.
         * @param {string} t - The target string that must become a subsequence of `s`.
         * @returns {number} The minimum number of characters to append to `s`.
         *
         * @example
         * s = "coaching", t = "coding"
         * // Matches "c", "o", "i", "n" in order.
         * // Remaining characters: "g"
         * // Returns 2 ("dg" needs to be appended).
         *
         * @example
         * s = "abcde", t = "a"
         * // "a" is already a subsequence of "abcde".
         * // Returns 0.
         */

        let i = 0,
            j = 0;

        while (i <= s.length - 1) {
            if (s[i] == t[j]) {
                i++;
                j++;
            } else {
                i++;
            }
        }

        // if t pointer reached to end, means no need to add subsequance from t
        if (j > t.length - 1) {
            return 0;
        }

        // if s pointer reached to end, means need to add remaining susequance from t(t.length-j) part of it.
        if (i > s.length - 1) {
            return t.length - j;
        }
    }
}
