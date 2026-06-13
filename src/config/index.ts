import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  // DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  // JWT_SECRET: z.string().min(1, "JWT_SECRET is required"),
  // CORS_ORIGIN: z.string().min(1, "CORS_ORIGIN is required"),
});

const parsedEnv = envSchema.parse(process.env);

const conf = {
  PORT: parsedEnv.PORT,
  ENV: parsedEnv.NODE_ENV,
  // DATABASE_URL: parsedEnv.DATABASE_URL,
  // JWT_SECRET: parsedEnv.JWT_SECRET,
  // CORS_ORIGIN: parsedEnv.CORS_ORIGIN,
};

export default conf;
