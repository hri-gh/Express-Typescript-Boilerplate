import app from "./app.js";
import conf from "./config/index.js";
import { logger } from "@/utils/logger.js";

const port = conf.PORT;

const server = app.listen(port, () => {
  logger.info(`Server running at http://localhost:${port}`);
});

// Graceful shutdown handler
const shutdown = (signal: string) => {
  logger.info(`${signal} received. Shutting down gracefully...`);

  // Stop accepting new connections; finish existing ones
  server.close(() => {
    logger.info("All connections closed. Process exiting.");
    process.exit(0);
  });

  // Force-kill if connections don't drain within 10 seconds
  setTimeout(() => {
    logger.warn("Forcing shutdown after timeout.");
    process.exit(1);
  }, 10_000);
};

// Docker, Render, Railway, PM2, Kubernetes all send SIGTERM to stop a process
process.on("SIGTERM", () => shutdown("SIGTERM"));

// Ctrl+C in terminal during development
process.on("SIGINT", () => shutdown("SIGINT"));

// Catch unhandled promise rejections (e.g. DB query that threw but wasn't caught)
process.on("unhandledRejection", (reason: unknown) => {
  logger.error({ err: reason }, "Unhandled Promise Rejection");
  shutdown("unhandledRejection");
});
