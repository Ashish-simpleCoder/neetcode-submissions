class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    sumCounts(nums: number[]): number {
        // First solution - count all subarray distinct size and sum the square
        // Brute force + Set

        
        /**
         * Calculates the sum of squares of distinct element counts across
         * all possible contiguous subarrays of the given array.
         *
         * APPROACH: Brute Force + Hash Set
         *
         * STEP-BY-STEP EXPLANATION:
         *
         * 1. Initialize a variable `sum` to store the final result.
         *
         * 2. Use an outer loop (`i`) to select the starting index of
         *    each possible subarray.
         *
         * 3. For every starting index, create a new Set.
         *    - The Set stores only unique elements.
         *    - A new Set is required for every starting index because
         *      each subarray must be evaluated independently.
         *
         * 4. Use an inner loop (`j`) to expand the current subarray
         *    from the starting index towards the end of the array.
         *
         * 5. Add the current element `nums[j]` to the Set.
         *    - If the element is already present, the Set remains unchanged.
         *    - If it is a new element, the Set size increases by one.
         *
         * 6. Get the number of distinct elements using `Set.size`.
         *
         * 7. Calculate the square of the distinct element count and
         *    add it to the final sum.
         *
         * 8. Continue expanding the subarray until the inner loop
         *    reaches the end of the array.
         *
         * 9. Move the outer loop to the next starting index,
         *    initialize a fresh Set, and repeat the process.
         *
         * 10. Once all possible subarrays have been evaluated,
         *     return the accumulated sum.
         *
         * EXAMPLES:
         *
         * @example
         * sumCounts([1, 2, 1]);
         * // Subarrays and their contributions:
         * // [1]       -> 1² = 1
         * // [1, 2]    -> 2² = 4
         * // [1, 2, 1] -> 2² = 4
         * // [2]       -> 1² = 1
         * // [2, 1]    -> 2² = 4
         * // [1]       -> 1² = 1
         * // Total: 1 + 4 + 4 + 1 + 4 + 1 = 15
         * // Output: 15
         *
         * @example
         * sumCounts([1, 1]);
         * // Subarrays and their contributions:
         * // [1]    -> 1² = 1
         * // [1, 1] -> 1² = 1
         * // [1]    -> 1² = 1
         * // Total: 1 + 1 + 1 = 3
         * // Output: 3
         *
         * COMPLEXITY ANALYSIS:
         *
         * Time Complexity: O(n²) expected
         * - Outer loop executes n times.
         * - Inner loop executes at most n times for each iteration.
         * - Set insertion takes O(1) expected time.
         *
         * Space Complexity: O(n)
         * - A Set can store at most n distinct elements.
         * - No additional subarray arrays are created.
         *
         * @param {number[]} nums - Input array of integers.
         * @returns {number} Sum of squared distinct-element counts
         *                   across all contiguous subarrays.
         */
        let sum = 0;

        for (let i = 0; i < nums.length; i++) {
            const uniqueCountSet = new Set();

            for (let j = i; j < nums.length; j++) {
                uniqueCountSet.add(nums[j]);

                const subArrayDistinctSize = uniqueCountSet.size;

                sum += subArrayDistinctSize ** 2;
            }
        }

        return sum;
    }
}
