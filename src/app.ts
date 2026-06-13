import express, { Request, Response } from "express";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

// // Security Headers
app.use(helmet());

// // Logging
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

app.get("/health-check", (req: Request, res: Response) => {
  res.send("Server is running! ✅");
});

// Routes

import userRouter from "./routes/user.routes.js"; // Example Usage

// Api Routes

app.use("/api/users", userRouter); // Example Usage

app.use(errorMiddleware);

export default app;
