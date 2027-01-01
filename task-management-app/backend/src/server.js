import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import pool from "./config/db.js";

import taskRoutes from "./routes/taskRoutes.js";

import errorMiddleware from "./middleware/errorMiddleware.js";
import notFoundMiddleware from "./middleware/notFoundMiddleware.js";

dotenv.config();

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// API HEALTH
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "healthy",
        service: "Task Management API"
    });
});

// DATABASE HEALTH
app.get("/health/db", async (req, res, next) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            success: true,
            database: "connected"
        });
    } catch (error) {
        next(error);
    }
});

// API ROUTES
app.use("/api/tasks", taskRoutes);

// ERROR HANDLING
app.use(notFoundMiddleware);
app.use(errorMiddleware);

// START SERVER
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await pool.query("SELECT NOW()");

        console.log("Neon PostgreSQL connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();