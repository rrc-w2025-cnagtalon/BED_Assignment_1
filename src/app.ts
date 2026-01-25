import express, { Express } from "express";
import { calculatePortfolioPerformance, Portfolio } from './portfolio/portfolioPerformance';

// Initialize Express application
const app: Express = express();

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

/**
 * Represents the response structure for a health check endpoint
 */
interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}

/**
 * GET /api/v1/health
 * @description Checks the health of the API.
 * @returns {HealthCheckResponse} 200 - An object containing the status of the API.
 */
app.get("/api/v1/health", (req, res) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.status(200).json(healthData);
});

/**
 * GET /api/v1/portfolio/performance
 * @description Calculates and gets the performance of a portfolio based on inputs.
 * @query {string} initialInvestment - The starting amount (must be numeric.
 * @query {string} currentValue - The current dollar amount (must be numeric).
 * @returns {Portfolio} 200 - The portfolio summary data.
 * @returns {object} 400 - Error message if inputs are missing or non-numeric.
 */
app.get("/api/v1/portfolio/performance", (req, res) => {
    const initial: number = parseFloat(req.query.initialInvestment as string);
    const current: number = parseFloat(req.query.currentValue as string);

    // Checks if the params are valid, if not, throw error.
    if (isNaN(initial) || isNaN(current)) {
        return res.status(400).json({ 
            error: "Please provide valid numeric values for initialInvestment and currentValue." 
        });
    }

    const result: Portfolio = calculatePortfolioPerformance(initial, current);
    res.status(200).json(result);
});

export default app; 
