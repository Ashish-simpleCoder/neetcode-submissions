class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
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
