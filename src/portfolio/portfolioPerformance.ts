/**
 * Represents the structure of a Portfolio object.
 */
interface Portfolio {
    initialInvestment: number,
    currentValue: number,
    profitOrLoss: number,
    percentageChange: number,
    performanceSummary: string
}

/**
 * Calculates a given portfolio's performance statistics.
 * @param initialInvestment The money that was originally put in.
 * @param currentValue The current market value.
 * @returns A Portfolio object that has the calculated statistics.
 */
export function calculatePortfolioPerformance(initialInvestment: number, currentValue: number): Portfolio {
    const profitOrLoss = currentValue - initialInvestment;
    const percentageChange = (profitOrLoss / initialInvestment) * 100;

    const performanceSummary = (percentageChange > 20)
        ? `Excellent performance! Your investments are doing great.`
        : `The portfolio has performed poorly.`

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
    };
}
