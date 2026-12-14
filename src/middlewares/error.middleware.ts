
import { Request, Response, NextFunction } from "express";
import { AppError } from "../types/item.types.js";

export const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;

  res.status(statusCode).json({
    status: "error",
    statusCode,
    message: err.message || "Internal Server Error",
    path: req.originalUrl,
    timestamp: new Date().toISOString()
  });
};
