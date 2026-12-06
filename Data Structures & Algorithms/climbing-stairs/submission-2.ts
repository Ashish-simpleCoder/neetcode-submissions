class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        const mp = new Map();
        // recursion
        function climb(n) {
            if (mp.has(n)) {
                return mp.get(n);
            }
            // Must give n
            if (n <= 2) {
                return n;
            }

            const f1 = climb(n - 1);
            const f2 = climb(n - 2);
            mp.set(n - 1, f1);
            mp.set(n - 2, f2);
            return f1 + f2;
        }
        return climb(n);
    }
}
