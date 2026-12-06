class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        // optimizing solution 2
        /**
         * Calculates the maximum amount of money that can be robbed from
         * houses arranged in a circular manner without robbing two adjacent houses.
         *
         * Example:
         * nums = [2, 9, 8, 3, 6]
         *
         * Since the first and last houses are adjacent, they cannot both be robbed.
         * Divide the circular problem into two independent scenarios:
         *
         * 1. Exclude the last house:
         *    Consider houses from index 0 to n - 2.
         *
         *    dp[0] = 2
         *    dp[1] = max(2, 9) = 9
         *    dp[2] = max(2 + 8, 9) = 10
         *    dp[3] = max(9 + 3, 10) = 12
         *
         *    dp = [2, 9, 10, 12]
         *    Maximum amount = 12 (9 + 3)
         *
         * 2. Exclude the first house:
         *    Consider houses from index 1 to n - 1.
         *
         *    dp2[1] = 9
         *    dp2[2] = max(9, 8) = 9
         *    dp2[3] = max(9 + 3, 9) = 12
         *    dp2[4] = max(9 + 6, 12) = 15
         *
         *    dp2 = [empty, 9, 9, 12, 15]
         *    Maximum amount = 15 (9 + 6)
         *
         * Final result:
         *    max(dp[n - 2], dp2[n - 1]) = max(12, 15) = 15
         *
         * DP Transition:
         *    dp[i] = max(dp[i - 2] + nums[i], dp[i - 1])
         *
         * At every house, choose between:
         *    - Rob the current house and add its money to the maximum from
         *      two houses back.
         *    - Skip the current house and retain the maximum from the
         *      previous house.
         *
         * Base Cases:
         *    - No houses: return 0.
         *    - At most 3 houses: return the maximum individual value.
         *
         * Time Complexity: O(n)
         *    Each house is processed at most once across both scenarios.
         *
         * Space Complexity: O(n)
         *    Two DP arrays are maintained, each storing intermediate results.
         *
         */
        const n = nums.length;

        if (n == 0) {
            return 0;
        }

        if (n <= 3) {
            return Math.max(...nums);
        }

        // start robbering from first house to n-2
        const dp = [];
        dp[0] = nums[0];
        dp[1] = Math.max(dp[0], nums[1]);

        // start robbering from second house to n-1
        const dp2 = [];
        dp2[1] = nums[1];
        dp2[2] = Math.max(nums[1], nums[2]);

        for (let i = 2; i <= nums.length - 1; i++) {
            // excluding last
            if (i <= nums.length - 2) {
                dp[i] = Math.max(dp[i - 2] + nums[i], dp[i - 1]);
            }
            // including last
            if (i >= 3 && i <= nums.length - 1) {
                dp2[i] = Math.max(dp2[i - 2] + nums[i], dp2[i - 1]);
            }
        }

        // console.log(dp, dp2);

        return Math.max(dp.at(-1), dp2.at(-1));
    }
}
