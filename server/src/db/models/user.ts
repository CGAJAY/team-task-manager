import { Schema, model, Types } from "mongoose";

interface IUSER {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
    avatarUrl?: string;
    createdAt: string;
    updatedAt: string;
}

const userSchema = new Schema<IUSER>(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
        },

        lastName: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        passwordHash: {
            type: String,
            required: true,
        },

        avatarUrl: {
            type: String,
        },
    },
    { timestamps: true },
);
