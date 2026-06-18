import express, { Request, Response } from "express";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import { ApiResponse } from "@/utils/api/ApiResponse.js";
import { globalRateLimiter } from "@/middlewares/rate-limit.middleware.js";

const app = express();

// Security Headers
app.use(helmet());

// Rate Limiting
app.use(globalRateLimiter);

// Logging
app.use(morgan("dev"));

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

// To allow multiple origins --------
// const allowedOrigins = conf.CORS_ORIGIN?.split(",") || [];

// app.use(
//     cors({
//         origin: (origin, callback) => {
//             // allow Postman / server-to-server
//             if (!origin) return callback(null, true);

//             if (allowedOrigins.includes(origin)) {
//                 return callback(null, true);
//             }

//             return callback(new Error("Not allowed by CORS"));
//         },
//         credentials: true,
//     })
// );
// -------------------------

app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req: Request, res: Response) => {
  ApiResponse.success(res, "Server is running! ✅");
});

// API Routes
import userRouter from "./routes/user.routes.js"; // Example Usage
app.use("/api/v1/users", userRouter); // Example Usage

// 404 Handler
app.use((_req: Request, res: Response) => {
  ApiResponse.error(res, "Route not found", 404);
});

// Error Handling
app.use(errorMiddleware);

export default app;
