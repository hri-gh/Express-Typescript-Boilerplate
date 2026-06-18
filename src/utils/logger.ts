import pino from "pino";
import conf from "../config/index.js";

// export const logger = {
//   info: (msg: string) => {
//     console.log(`\x1b[32m[INFO]\x1b[0m [${new Date().toISOString()}] ${msg}`);
//   },
//   warn: (msg: string) => {
//     console.warn(`\x1b[33m[WARN]\x1b[0m [${new Date().toISOString()}] ${msg}`);
//   },
//   error: (msg: string, error?: unknown) => {
//     console.error(
//       `\x1b[31m[ERROR]\x1b[0m [${new Date().toISOString()}] ${msg}`,
//     );
//     if (error) {
//       console.error(error);
//     }
//   },
// };

export const logger = pino({
  level: conf.ENV === "production" ? "info" : "debug",
  // timestamp: pino.stdTimeFunctions.isoTime,
  formatters: {
    level(label, number) {
      return { level: label };
    },
  },
});
