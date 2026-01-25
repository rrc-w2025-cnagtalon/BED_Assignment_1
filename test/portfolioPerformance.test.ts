import { calculatePortfolioPerformance } from "../src/portfolio/portfolioPerformance";

// Test for the function
describe("calculatePortfolioPerformance", () => {
    it("should return correct portfolio performance calculation with significant gain message", () => {
        // Arrange
        const initial = 1000;
        const current = 1500; 

        // Act
        const result = calculatePortfolioPerformance(initial, current);

        // Assert
        expect(result.percentageChange).toBe(50);
        expect(result.performanceSummary).toBe(`The portfolio has gained significantly with a profit of $500.`);
        expect(result.profitOrLoss).toBe(500);
    });
});