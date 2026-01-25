/**
 * Represents the structure of a Portfolio object.
 */
export interface Portfolio {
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
    const profitOrLoss: number = currentValue - initialInvestment;
    const percentageChange:number = (profitOrLoss / initialInvestment) * 100;

    const performanceSummary: string = (percentageChange >= 30)
    ? `Excellent performance! Your investments are doing great.`
    : (percentageChange >= 10)
        ? `Solid gain. Keep monitoring your investments.`
        : (percentageChange > 0)
            ? `Modest gain. Your portfolio is growing slowly.`
            : (percentageChange === 0)
                ? `No change. Your portfolio is holding steady.`
                : (percentageChange >= -10)
                    ? `Minor loss. Stay calm and review your options.`
                    : `Significant loss. Review your portfolio strategy.`;

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
    };
}
