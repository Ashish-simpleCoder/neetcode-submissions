class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        /**
         * Calculates the maximum amount of money that can be robbed
         * without robbing two adjacent houses.
         *
         * Example:
         * nums = [2, 7, 9, 3, 1]
         *
         * - dp[0] = 2
         *   Only one house is available, so rob the first house.
         *
         * - dp[1] = max(2, 7) = 7
         *   Choose either the first or second house, since they are adjacent.
         *
         * - dp[2] = max(dp[0] + 9, dp[1])
         *         = max(2 + 9, 7) = 11
         *   Either rob the current house along with the first house,
         *   or skip it and keep the previous maximum.
         *
         * - dp[3] = max(dp[1] + 3, dp[2])
         *         = max(7 + 3, 11) = 11
         *
         * - dp[4] = max(dp[2] + 1, dp[3])
         *         = max(11 + 1, 11) = 12
         *
         * At every house, we have two choices:
         *
         * 1. Rob the current house:
         *    Add its money to the maximum amount robbed up to two houses back.
         *
         * 2. Skip the current house:
         *    Keep the maximum amount robbed up to the previous house.
         *
         * Recurrence relation:
         * dp[i] = max(dp[i - 2] + nums[i], dp[i - 1])
         *
         * Base cases:
         * dp[0] = nums[0]
         * dp[1] = max(nums[0], nums[1])
         *
         * Final result = dp[n - 1]
         *
         * Time Complexity: O(n)
         * Space Complexity: O(n)
         *
         */
        if (nums.length == 0) {
            return 0;
        }
        if (nums.length <= 2) {
            return Math.max(...nums);
        }

        const dp = [];
        dp[0] = nums[0];
        // do not use dp[1] = nums[0]
        // due to adjacent house problem.
        // pick either first or second and put in dp.
        dp[1] = Math.max(nums[0], nums[1]);

        for (let i = 2; i <= nums.length - 1; i++) {
            const current_house_cost = nums[i];
            dp[i] = Math.max(dp[i - 2] + current_house_cost, dp[i - 1]);
        }

        return dp.at(-1);
    }
}
