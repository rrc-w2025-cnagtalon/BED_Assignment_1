import { calculatePortfolioPerformance, Portfolio } from "../src/portfolio/portfolioPerformance";

// Test for the function
describe("calculatePortfolioPerformance", () => {
    it("should return correct portfolio performance calculation with doing Excellent performance!", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 16000; 

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.percentageChange).toBe(60);
        expect(result.performanceSummary).toBe(`Excellent performance! Your investments are doing great.`);
        expect(result.profitOrLoss).toBe(6000);
    });

    it("should return correct portfolio performance calculation with Excellent performance! message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 13000;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBe(3000);
        expect(result.percentageChange).toBe(30);
        expect(result.performanceSummary).toBe(`Excellent performance! Your investments are doing great.`);
    });

    it("should return correct portfolio performance calculation with solid gain message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 12999.9;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(2999.9);
        expect(result.percentageChange).toBeCloseTo(30);
        expect(result.performanceSummary).toBe(`Solid gain. Keep monitoring your investments.`);
    });

    it("should return correct portfolio performance calculation with solid gain message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 11000;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(1000);
        expect(result.percentageChange).toBeCloseTo(10);
        expect(result.performanceSummary).toBe(`Solid gain. Keep monitoring your investments.`);
    });

    it("should return correct portfolio performance calculation with modest gain message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 10999.9;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(999.9);
        expect(result.percentageChange).toBeCloseTo(10);
        expect(result.performanceSummary).toBe(`Modest gain. Your portfolio is growing slowly.`);
    });

    it("should return correct portfolio performance calculation with modest gain message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 10000.1;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(.1);
        expect(result.percentageChange).toBeCloseTo(0);
        expect(result.performanceSummary).toBe(`Modest gain. Your portfolio is growing slowly.`);
    });

    it("should return correct portfolio performance calculation with no gain message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 10000;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(0);
        expect(result.percentageChange).toBeCloseTo(0);
        expect(result.performanceSummary).toBe(`No change. Your portfolio is holding steady.`);
    });

    it("should return correct portfolio performance calculation with minor loss message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 9999.9;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(-0.1);
        expect(result.percentageChange).toBeCloseTo(0);
        expect(result.performanceSummary).toBe(`Minor loss. Stay calm and review your options.`);
    });

    it("should return correct portfolio performance calculation with minor loss message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 9000;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(-1000);
        expect(result.percentageChange).toBeCloseTo(-10);
        expect(result.performanceSummary).toBe(`Minor loss. Stay calm and review your options.`);
    });

    it("should return correct portfolio performance calculation with significant loss message", () => {
        // Arrange
        const initialInvestment: number = 10000;
        const currentValue: number = 8999.9;

        // Act
        const result: Portfolio = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBeCloseTo(-1000.1);
        expect(result.percentageChange).toBeCloseTo(-10);
        expect(result.performanceSummary).toBe(`Significant loss. Review your portfolio strategy.`);
    });
});