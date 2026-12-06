class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        // optimizing solution 2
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
