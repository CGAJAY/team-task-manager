import mongoose from "mongoose";
import { MONGO_URI } from "@/constants/index.js";

export const connectToDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
    } catch (error) {
        console.error("Failed to connect to the database");
    }
};
