import { calculatePortfolioPerformance, Portfolio } from "../src/portfolio/portfolioPerformance";
import request from "supertest";
import app from "../src/app";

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

describe("API Endpoint Integration Tests", () => {
    
    it("should return 200 and valid calculation for the portfolio performance endpoint", async () => {
        // Arrange
        const url: string = "/api/v1/portfolio/performance?initialInvestment=1000&currentValue=1500";

        // Act
        const response: request.Response = await request(app).get(url);

        // Assert
        const result: Portfolio = response.body;
        expect(response.status).toBe(200);
        expect(result.percentageChange).toBeCloseTo(50);
        expect(result.performanceSummary).toBe(`Excellent performance! Your investments are doing great.`);
    });

    it("should return 400 error when numeric parameters are missing", async () => {
        // Arrange
        const url: string = "/api/v1/portfolio/performance";

        // Act
        const response: request.Response = await request(app).get(url);

        // Assert
        expect(response.status).toBe(400);
        expect(response.body.error).toBeDefined();
    });
});