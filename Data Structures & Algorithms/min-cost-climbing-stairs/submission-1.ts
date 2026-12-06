class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost: number[]): number {
        /**
         * Calculates the minimum cost required to reach the top of the staircase.
         *
         * Example:
         * cost = [1, 2, 3]
         *
         * - dp[0] = 1  → Minimum cost to reach step 0.
         * - dp[1] = 2  → Minimum cost to reach step 1.
         * - dp[2] = 1 + min(1, 2) = 2
         *
         * Each step can be reached from either of the previous two steps.
         * Therefore, the minimum cost to reach step i is:
         *
         * dp[i] = cost[i] + min(dp[i - 1], dp[i - 2])
         *
         * We can reach the top by taking the last step or jumping
         * directly from the second-last step.
         *
         * Final result = min(dp[n - 1], dp[n - 2]) = 1
         *
         * Time Complexity: O(n)
         * Space Complexity: O(n)
         *
         * @param {number[]} cost - Cost associated with each staircase step.
         * @returns {number} Minimum cost required to reach the top.
         */
        const dp = [];
        dp[0] = cost[0];
        dp[1] = cost[1];

        for (let i = 2; i <= cost.length - 1; i++) {
            dp[i] = Math.min(dp[i - 1], dp[i - 2]) + cost[i];
        }

        return Math.min(dp.at(-1), dp.at(-2));
    }
}
