class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const mp = new Map();

        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i];

            if (mp.has(diff)) {
                return [i, mp.get(diff)];
            } else {
                mp.set(nums[i], i);
            }
        }
    }
}
