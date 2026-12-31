import "dotenv/config";

import express from "express";
import cors from "cors";

import pool from "./config/database.js";
import studentRoutes from "./routes/studentRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

const PORT = process.env.PORT || 5000;


// MIDDLEWARE

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());


// HOME ROUTE

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Management API",
        status: "Running"
    });
});


// HEALTH CHECK

app.get("/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            success: true,
            status: "healthy",
            database: "connected"
        });

    } catch (error) {
        res.status(503).json({
            success: false,
            status: "unhealthy",
            database: "disconnected"
        });
    }
});


// STUDENT ROUTES

app.use("/api/students", studentRoutes);


// ERROR HANDLER

app.use(errorHandler);


// START SERVER

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});