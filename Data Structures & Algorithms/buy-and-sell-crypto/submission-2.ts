class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let maxProfit = 0;
        let buy = prices[0];
        for (let i = 1; i < prices.length; i++) {
            const sell = prices[i];
            if (sell < buy) {
                buy = sell;
                continue;
            }
            const diff = sell - buy;
            maxProfit = Math.max(diff, maxProfit);
        }

        return maxProfit
    }
}
