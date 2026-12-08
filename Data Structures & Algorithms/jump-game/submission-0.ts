class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        // solution 1 - greedy approach
        // all nums are positive

        /**
         * Determines whether it is possible to reach the last index of the array
         * starting from the first index.
         *
         * Approach: Greedy (Backward Traversal)
         *
         * Core Idea:
         * - Instead of calculating how far we can jump from the beginning,
         *   work backward from the last index.
         * - Maintain a `goal` pointer representing the nearest index that must
         *   be reachable to eventually reach the last index.
         *
         * Algorithm:
         * - Initialize `goal` to the last index of the array.
         * - Traverse the array backward, starting from the second-last index.
         * - For every index:
         *   - Calculate the maximum reachable index using i + nums[i].
         *   - If the current index can reach or pass the current goal:
         *     - Update `goal` to the current index.
         *   - Otherwise, keep the existing goal.
         * - After traversing the array:
         *   - If `goal` becomes 0, the first index can reach the last index.
         *   - Otherwise, reaching the last index is impossible.
         *
         * Example 1:
         * Input: [2, 3, 1, 1, 4]
         *
         * Initial goal = 4
         *
         * i = 3: 3 + nums[3] = 4  → goal = 3
         * i = 2: 2 + nums[2] = 3  → goal = 2
         * i = 1: 1 + nums[1] = 4  → goal = 1
         * i = 0: 0 + nums[0] = 2  → goal = 0
         *
         * Output: true
         *
         * Example 2:
         * Input: [3, 2, 1, 0, 4]
         *
         * Initial goal = 4
         *
         * i = 3: 3 + nums[3] = 3  → cannot reach goal
         * i = 2: 2 + nums[2] = 3  → cannot reach goal
         * i = 1: 1 + nums[1] = 3  → cannot reach goal
         * i = 0: 0 + nums[0] = 3  → cannot reach goal
         *
         * Final goal = 4
         *
         * Output: false
         *
         * Time Complexity: O(n)
         * - The array is traversed exactly once in reverse order.
         * - Each iteration performs a constant-time comparison and update.
         *
         * Space Complexity: O(1)
         * - Only a single variable (`goal`) is maintained.
         *
         * @param {number[]} nums - Array where each element represents the maximum
         *                          number of steps that can be jumped forward.
         * @returns {boolean} True if the last index is reachable; otherwise false.
         */

        let goal = nums.length - 1;

        for (let i = nums.length - 2; i >= 0; i--) {
            // if goal does not matches, then just move forward
            if (i + nums[i] >= goal) {
                goal = i;
            }
        }

        return goal === 0;
    }
}
