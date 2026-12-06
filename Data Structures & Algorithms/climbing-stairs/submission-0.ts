class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        // Using dp.
        if (n == 1) {
            return 1;
        }
        let dp = [];
        dp[0] = 1;
        dp[1] = 2;

        for (let i = 2; i <= n - 1; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
        }

        return dp[n - 1];
    }
}
