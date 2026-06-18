import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/errors/ApiError.js";
import { logger } from "../utils/logger.js";
import { ApiResponse } from "../utils/api/ApiResponse.js";

export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Handle Invalid JSON
  if (err.type === "entity.parse.failed") {
    return ApiResponse.error(res, "Invalid JSON format", 400);
  }

  // Known Errors (ApiError and its subclasses like NotFoundError)
  if (err instanceof ApiError) {
    // Log error on server
    logger.error(err.errors ?? null, err.message);
    return ApiResponse.error(res, err.message, err.statusCode, err.errors);
  }

  // Log Unknown error on server
  logger.error("UNEXPECTED ERROR", err);
  return ApiResponse.error(res, "Internal Server Error", 500);
};
