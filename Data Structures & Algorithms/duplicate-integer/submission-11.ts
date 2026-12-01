class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const mp = new Set();

        for (let i = 0; i < nums.length; i++) {
            if (mp.has(nums[i])) {
                return true;
            } else {
                mp.add(nums[i]);
            }
        }

        return false;
    }
}
