class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map()

        for(let i=0; i<nums.length;i++){
            const item = nums[i]
            const diff = target-item

                console.log(diff)
            if(map.has(diff)){
                return [map.get(diff),i]
            }else{
                map.set(item, i)
            }
        }
    }
}
