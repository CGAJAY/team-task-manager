import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { authRouter } from "./auth.js";
import { vi } from "zod/locales";

const v1Router = Router();
v1Router.get("/", (req, res) => {
    res.status(StatusCodes.OK).json({
        success: true,
        message: "Welcome to v1",
    });
});

v1Router.use("/auth", authRouter);

export { v1Router };
