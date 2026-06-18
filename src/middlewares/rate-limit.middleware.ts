import { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { ApiResponse } from "@/utils/api/ApiResponse.js";

export const globalRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  handler: (req: Request, res: Response) => {
    ApiResponse.error(res, "Too many requests, please try again later", 429);
  },
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  handler: (_req: Request, res: Response) => {
    ApiResponse.error(res, "Too many attempts, please try again later.", 429);
  },
});
