import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors/app.error";
import logger from "../config/logger.config";

const isAppError = (err: unknown): err is AppError => {
    return Boolean(
        err &&
        typeof err === "object" &&
        "statusCode" in err &&
        typeof (err as AppError).statusCode === "number" &&
        "message" in err
    );
};

export const appErrorHandler = (err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (!isAppError(err)) {
        next(err);
        return;
    }

    logger.error(err.message, {
        statusCode: err.statusCode,
        stack: err.stack,
        method: req.method,
        path: req.originalUrl,
        query: req.query,
        params: req.params
    });

    res.status(err.statusCode).json({
        success: false,
        message: err.message
    });
}

export const genericErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    logger.error(err.message, {
        statusCode: 500,
        stack: err.stack,
        method: req.method,
        path: req.originalUrl,
        query: req.query,
        params: req.params
    });

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}
