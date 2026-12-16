class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs: string[]): string {
        // solution 1: my own
        // pointer appraoch
        

        /**
         * Finds the longest common prefix shared by all strings in the given array.
         *
         * Uses a vertical scanning approach:
         * - `strIdxPointer` tracks the current character position being checked
         *   across all strings.
         * - `tmp_prefix` stores the character at the current position if all strings
         *   have the same character at that position.
         * - `longestPrefix` stores the accumulated common prefix.
         *
         * For each character position:
         * 1. Iterate through every string in `strs`.
         * 2. If an empty string is encountered, return the current `longestPrefix`
         *    because an empty string cannot share a non-empty prefix.
         * 3. Compare the current character of each string against the first
         *    character found at that position (`tmp_prefix`).
         * 4. If a mismatch is found, return `longestPrefix` because no further
         *    characters can be part of the common prefix.
         * 5. If all strings have the same character at the current position,
         *    append that character to `longestPrefix`.
         * 6. If the character position reaches the end of the first string,
         *    return `longestPrefix` because there cannot be a longer common
         *    prefix than the first string.
         *
         * @param {string[]} strs - An array of strings to compare.
         * @returns {string} The longest common prefix shared by all strings.
         *
         * @example
         * strs = ["bat", "bag", "bank", "band"]
         * // First position: all strings have "b".
         * // Second position: all strings have "a".
         * // Third position: characters don't match.
         * // Returns "ba".
         *
         * @example
         * strs = ["dance", "dag", "danger", "damage"]
         * // First position: all strings have "d".
         * // Second position: all strings have "a".
         * // Third position: characters don't match.
         * // Returns "da".
         *
         * @example
         * strs = ["neet", "feet"]
         * // First position: "n" !== "f".
         * // Returns "".
         */

        let longestPrefix = "";
        let strIdxPointer = -1;

        while (++strIdxPointer <= strs[0].length-1) {
            let tmp_prefix = "";
            for (let i = 0; i <= strs.length - 1; i++) {
                if (strs[i] == "") 
                {
                    return longestPrefix;
                }

                if (tmp_prefix && strs[i][strIdxPointer] != tmp_prefix) 
                {
                    return longestPrefix;
                } 
                else if (!tmp_prefix) 
                {
                    tmp_prefix = strs[i][strIdxPointer];
                }
                // if matches the prefix then do nothing
            }

            longestPrefix += tmp_prefix;

            // if string character pointer has reached beyond the length of first string of strs, then break and return the resutllt
            // if(strIdxPointer >= strs[0].length-1)
            // {
            //     return longestPrefix
            // }

        }

        return longestPrefix
    }
}
