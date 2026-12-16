import "dotenv/config";
import express, { Express } from "express";
import { clerkMiddleware } from "@clerk/express";
import morgan from "morgan";
import cors from "cors";
import { clerkMiddleware } from "@clerk/express";

import setupSwagger from "../config/swagger";
import corsOptions from "../config/cors";
import savingsGoalRoutes from "./api/v1/routes/savingsGoalRoutes";
import expenseCategoryRoutes from "./api/v1/routes/expenseCategoryRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";

// initialize express application
const app: Express = express();

// Clerk reads the session token from the Authorization header.
app.use(clerkMiddleware());

// add morgan middleware, combined format logs info about each HTTP request
app.use(morgan("combined"));

// allow express to parse json
app.use(express.json());

// allow the React app to call this server
app.use(cors(corsOptions));

// Clerk reads any session token sent from the frontend.
app.use(clerkMiddleware());

// invoke swagger middleware for serving docs in /api-docs
setupSwagger(app);

// savings goal routes
app.use("/api/v1", savingsGoalRoutes);

// expense category routes
app.use("/api/v1", expenseCategoryRoutes);

// listen for requests on root and send simple text response
/**
 * @openapi
 * /:
 *   get:
 *     summary: Check that the backend is running
 *     responses:
 *       200:
 *         description: A short text response
 */
app.get("/", (_req, res) => {
    res.send("Got response from backend!");
});

app.use(errorHandler);

export default app;
