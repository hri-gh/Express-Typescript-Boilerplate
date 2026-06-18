import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { BadRequestError } from "@/utils/errors/index.js";

export const validate =
  (schema: ZodSchema) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = await schema.parseAsync(req.body);
      req.body = parsed;
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        // Get only first error message
        // const message = error.issues[0].message;

        // const message = error.issues.map((err) => err.message); // Output format: ["Invalid email", "Name must be at least 2 characters"]

        const errors = error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })); // Output format: [{field: "email", message: "Invalid email"}, {field: "name", message: "Name must be at least 2 characters"}]

        return next(new BadRequestError("Validation failed", errors));
      }
      next(error);
    }
  };
