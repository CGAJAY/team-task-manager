import express from "express";
import dotenv from "dotenv";
import { StatusCodes } from "http-status-codes";

dotenv.config();

// Create an instance of the Express application
const app = express();
const PORT = process.env.PORT || 3005;

// Middleware to parse JSON bodies
app.use(express.json());

// Home endpoint
app.get("/", (req, res) => {
    res.status(StatusCodes.OK).json({
        success: true,
        message: "Welcome to the API!",
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
