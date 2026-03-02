import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import compression from "compression";
import { StatusCodes } from "http-status-codes";
import { connectToDatabase } from "./db/config.js";
import { PORT } from "@/constants/index.js";
import { v1Router } from "@/routes/v1/index.js";
// import cors from "cors";

dotenv.config();

// Create an instance of the Express application
const app = express();
app.use(helmet());
app.use(cookieParser());
app.use(compression());

// app.use(cors())

app.use(morgan("dev"));

// Middleware to parse JSON bodies
app.use(express.json());

// Home endpoint
app.get("/", (req, res) => {
    res.status(StatusCodes.OK).json({
        success: true,
        message: "Welcome to the API!",
    });
});

// Version 1 API routes
app.use("/api/v1", v1Router);

app.use((req, res) => {
    res.status(StatusCodes.NOT_FOUND).json({
        success: true,
        message: "Route not found",
    });
});

const start = async () => {
    try {
        // Connect to the database before starting the server
        await connectToDatabase();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to connect to the database", error);
        process.exit(1); // Exit the process with an error code
    }
};

start();
