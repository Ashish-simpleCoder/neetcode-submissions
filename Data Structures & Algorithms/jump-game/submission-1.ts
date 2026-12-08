class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        // solution 2 - greedy(forward)
        /**
         * Determines whether the last index of the array can be reached
         * starting from the first index.
         *
         * Approach: Greedy (Forward Traversal)
         *
         * Core Idea:
         * - Traverse the array from left to right.
         * - Maintain `maxReachedIdx`, representing the farthest index reachable
         *   from any position visited so far.
         * - At every index, check whether the current position is reachable.
         *
         * Algorithm:
         * - Initialize `maxReachedIdx` to 0 because the starting position is index 0.
         * - Iterate through the array:
         *   - Check whether the current index is beyond `maxReachedIdx`.
         *     - If true, the current index is unreachable, so return false.
         *   - Calculate the farthest index reachable from the current position:
         *     `i + nums[i]`.
         *   - Update `maxReachedIdx` with the maximum of the existing reachable
         *     boundary and the newly calculated reachable index.
         * - If the loop completes, return true because the last index is reachable.
         *
         * Example 1:
         * Input: [2, 3, 1, 1, 4]
         *
         * Initial maxReachedIdx = 0
         *
         * i = 0: Reachable? Yes → maxReachedIdx = max(0, 2) = 2
         * i = 1: Reachable? Yes → maxReachedIdx = max(2, 4) = 4
         * i = 2: Reachable? Yes → maxReachedIdx = max(4, 3) = 4
         * i = 3: Reachable? Yes → maxReachedIdx = max(4, 4) = 4
         * i = 4: Reachable? Yes → maxReachedIdx = max(4, 8) = 8
         *
         * Output: true
         *
         * Example 2:
         * Input: [3, 2, 1, 0, 4]
         *
         * Initial maxReachedIdx = 0
         *
         * i = 0: Reachable? Yes → maxReachedIdx = 3
         * i = 1: Reachable? Yes → maxReachedIdx = 3
         * i = 2: Reachable? Yes → maxReachedIdx = 3
         * i = 3: Reachable? Yes → maxReachedIdx = 3
         * i = 4: Reachable? No  → return false
         *
         * Output: false
         *
         * Time Complexity: O(n)
         * - The array is traversed at most once.
         * - Each iteration performs constant-time operations.
         *
         * Space Complexity: O(1)
         * - Only one variable (`maxReachedIdx`) is maintained.
         *
         * @param {number[]} nums - Array where each element represents the maximum
         *                          number of steps that can be jumped forward.
         * @returns {boolean} True if the last index is reachable; otherwise false.
         */

        let maxReachedIdx = 0;

        for (let i = 0; i <= nums.length - 1; i++) {
            if (i > maxReachedIdx) {
                return false;
            }
            maxReachedIdx = Math.max(maxReachedIdx, i + nums[i]);
        }

        return true;
    }
}
