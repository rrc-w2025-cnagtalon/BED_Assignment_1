import { calculatePortfolioPerformance } from "../src/portfolio/portfolioPerformance";

// Test for the function
describe("calculatePortfolioPerformance", () => {
    it("should return correct portfolio performance calculation with doing great message", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 16000; 

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.percentageChange).toBe(60);
        expect(result.performanceSummary).toBe(`Excellent performance! Your investments are doing great.`);
        expect(result.profitOrLoss).toBe(6000);
    });

    it("should return correct portfolio performance calculation with doing great message", () => {
        // Arrange
        const initial = 10000;
        const current = 13000;

        // Act
        const result = calculatePortfolioPerformance(initial, current);

        // Assert
        expect(result.profitOrLoss).toBe(3000);
        expect(result.percentageChange).toBe(30);
        expect(result.performanceSummary).toBe(`Excellent performance! Your investments are doing great.`);
    });
});