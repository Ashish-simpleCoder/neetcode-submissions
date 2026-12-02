class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let l = 0,
            r = numbers.length - 1;

        while (l < r) {
            const ln = numbers[l];
            const rn = numbers[r];

            // if the right number is equal/greater, then decrement right counter by one
            // this cases is not needed if negative numbers are present.
            // use this only for positive number arrays
            // if (rn >= target) {
            //     r--;
            //     continue;
            // }

            const sum = ln + rn;
            if (sum == target) {
                // returning 1-indexed array - means index starts from 1
                return [++l, ++r];
            }
            if (sum < target) {
                l++;
            }
            if (sum > target) {
                r--;
            }
        }
    }
}

