class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        // solution -3
        // kadanes algorithm
        /**
         * Finds the maximum possible sum of a contiguous subarray.
         *
         * Approach: Kadane's Algorithm (Dynamic Programming)
         *
         * Core Idea:
         * - Maintain a running sum (`newSumResult`) representing the sum of the
         *   current subarray.
         * - At every iteration, decide whether to continue the existing subarray
         *   or start a new subarray from the current element.
         *
         * Algorithm:
         * - Initialize `maxsum` with Number.MIN_SAFE_INTEGER to handle arrays
         *   containing only negative numbers.
         * - Initialize `newSumResult` to 0.
         * - Iterate through the array:
         *   - If the running sum becomes negative, reset it to 0.
         *     A negative sum will only decrease the sum of any future subarray.
         *   - Add the current element to the running sum.
         *   - Update `maxsum` whenever a larger subarray sum is found.
         * - Return `maxsum` after processing all elements.
         *
         * Example 1:
         * Input: [-1, -2]
         *
         * Iterations:
         * i = 0: Reset sum = 0, add -1 → running sum = -1, maxsum = -1
         * i = 1: Reset sum = 0, add -2 → running sum = -2, maxsum = -1
         *
         * Output: -1
         * Maximum subarray: [-1]
         *
         * Example 2:
         * Input: [2, -3, 4, -2, 2, 1, -1, 4]
         *
         * Iterations:
         * i = 0: 2  → running sum = 2,  maxsum = 2
         * i = 1: -3 → running sum = -1, maxsum = 2
         * i = 2: 4  → reset, running sum = 4, maxsum = 4
         * i = 3: -2 → running sum = 2,  maxsum = 4
         * i = 4: 2  → running sum = 4,  maxsum = 4
         * i = 5: 1  → running sum = 5,  maxsum = 5
         * i = 6: -1 → running sum = 4,  maxsum = 5
         * i = 7: 4  → running sum = 8,  maxsum = 8
         *
         * Output: 8
         * Maximum subarray: [4, -2, 2, 1, -1, 4]
         *
         * Time Complexity: O(n)
         * - The array is traversed exactly once.
         * - Each iteration performs constant-time operations.
         *
         * Space Complexity: O(1)
         * - Only two variables are maintained, regardless of input size.
         *
         * @param {number[]} nums - The input array of integers.
         * @returns {number} The maximum sum of any contiguous subarray.
         */
        let maxsum = Number.MIN_SAFE_INTEGER;
        const n = nums.length;

        let newSumResult = 0;
        for (let i = 0; i <= n - 1; i++) {
            // check sum at loop starting.
            // if negative, then reset to zero. it's only going to make thing negative
            if (newSumResult < 0) {
                newSumResult = 0;
            }
            newSumResult = nums[i] + newSumResult;

            maxsum = Math.max(maxsum, newSumResult);
        }

        return maxsum;
    }
}
