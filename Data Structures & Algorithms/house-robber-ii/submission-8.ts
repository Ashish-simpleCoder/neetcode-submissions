class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        /**
         * Calculates the maximum amount of money that can be robbed from
         * houses arranged in a circular manner without robbing two adjacent houses.
         *
         * Example:
         * nums = [2, 9, 8, 3, 6]
         *
         * Since the first and last houses are adjacent, we cannot rob both.
         * Divide the problem into two independent scenarios:
         *
         * 1. Exclude the last house (index 4):
         *    Consider [2, 9, 8, 3]
         *
         *    dp[0] = 2
         *    dp[1] = max(2, 9) = 9
         *    dp[2] = max(2 + 8, 9) = 10
         *    dp[3] = max(9 + 3, 10) = 12
         *
         *    Maximum amount = 12 (9 + 3)
         *
         * 2. Exclude the first house (index 0):
         *    Consider [9, 8, 3, 6]
         *
         *    dp[0] = 9
         *    dp[1] = max(9, 8) = 9
         *    dp[2] = max(9 + 3, 9) = 12
         *    dp[3] = max(9 + 6, 12) = 15
         *
         *    Maximum amount = 15 (9 + 6)
         *
         * Final result:
         *    max(12, 15) = 15
         *
         * DP Transition:
         *    dp[i] = max(dp[i - 2] + nums[i], dp[i - 1])
         *
         * Space Optimization:
         *    Instead of maintaining DP arrays, use two variables per scenario:
         *
         *    d2 = Previous two-house DP state (excluding last).
         *    d1 = Previous one-house DP state (excluding last).
         *
         *    p2 = Previous two-house DP state (excluding first).
         *    p1 = Previous one-house DP state (excluding first).
         *
         *    Update each scenario using:
         *    next = max(previousTwo + currentHouse, previousOne)
         *
         * Base Cases:
         *    - No houses: return 0.
         *    - At most 3 houses: return the maximum individual value.
         *
         * Time Complexity: O(n)
         * Space Complexity: O(1)
         *
         */
        // optimizing solution 3 with space optimization
        const n = nums.length;

        if (n == 0) {
            return 0;
        }

        if (n <= 3) {
            return Math.max(...nums);
        }

        // start robbering from first house to n-2
        let d2 = nums[0];
        let d1 = Math.max(nums[0], nums[1]);

        // start robbering from second house to n-1
        let p2 = nums[1];
        let p1 = Math.max(nums[1], nums[2]);

        for (let i = 2; i <= nums.length - 1; i++) {
            // excluding last
            if (i <= nums.length - 2) {
                let tmp = d1;
                d1 = Math.max(d2 + nums[i], d1);
                d2 = tmp;
            }
            // including last
            if (i >= 3 && i <= nums.length - 1) {
                let tmp = p1;
                p1 = Math.max(p2 + nums[i], p1);
                p2 = tmp;
            }
        }

        // console.log(d1, d2, p1, p2);

        return Math.max(d1, p1);
    }
}
