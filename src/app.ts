import express, { Express } from "express";
import { calculatePortfolioPerformance } from './portfolio/portfolioPerformance';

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

// Using the interface to type your response
app.get("/api/v1/health", (req, res) => {
    // Create a response object that matches our interface
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.status(200).json(healthData);
});

app.get("/api/v1/portfolio/performance", (req, res) => {
    const initial = parseFloat(req.query.initialInvestment as string);
    const current = parseFloat(req.query.currentValue as string);

    // Checks if the params are valid, if not, throw error.
    if (isNaN(initial) || isNaN(current)) {
        return res.status(400).json({ 
            error: "Please provide valid numeric values for initialInvestment and currentValue." 
        });
    }

    const result = calculatePortfolioPerformance(initial, current);
    res.status(200).json(result);
});

export default app; 
