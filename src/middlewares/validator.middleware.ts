
import { Request, Response, NextFunction } from "express";
import { AppError } from "../types/item.types.js";

export const requireStudentHeader = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const studentId = req.headers["x-student-id"];

  if (typeof studentId !== "string" || studentId.trim() === "") {
    return next(new AppError("Student ID header is required", 401));
  }

  next();
};

export const validateNewItem = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { name, price } = req.body;

  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    typeof price !== "number" ||
    price <= 0
  ) {
    return next(new AppError("Invalid item name or price", 400));
  }

  next();
};
