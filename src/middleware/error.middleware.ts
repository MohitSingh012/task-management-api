import type { ErrorRequestHandler } from "express";
import { ApiError } from "../utils/ApiError.js";

export const errorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next
) => {
  const statusCode =
    err instanceof ApiError ? err.statusCode : 500;

  const message =
    err instanceof Error ? err.message : "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message
  });
};