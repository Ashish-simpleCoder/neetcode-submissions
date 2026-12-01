class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const map = new Map();

        nums.forEach((n)=>{
            map.set(n, (map.get(n)?? 0) + 1)
        });
        let duplicate = false;
        [...map.values()].forEach((count)=>{
            if(count > 1){
                duplicate = true
            }
        })
        return duplicate
    }
}
