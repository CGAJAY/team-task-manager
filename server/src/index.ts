import express from "express";
import dotenv from "dotenv";
import { StatusCodes } from "http-status-codes";
import { connectToDatabase } from "./db/config.js";
import { PORT } from "./constants/index.js";

dotenv.config();

// Create an instance of the Express application
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Connect To Database
connectToDatabase();

// Home endpoint
app.get("/", (req, res) => {
    res.status(StatusCodes.OK).json({
        success: true,
        message: "Welcome to the API!",
    });
});

app.use((req, res) => {
    res.status(StatusCodes.NOT_FOUND).json({
        success: true,
        message: "Route not found",
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
