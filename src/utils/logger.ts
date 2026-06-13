export const logger = {
  info: (msg: string) => {
    console.log(`\x1b[32m[INFO]\x1b[0m [${new Date().toISOString()}] ${msg}`);
  },
  warn: (msg: string) => {
    console.warn(`\x1b[33m[WARN]\x1b[0m [${new Date().toISOString()}] ${msg}`);
  },
  error: (msg: string, error?: unknown) => {
    console.error(
      `\x1b[31m[ERROR]\x1b[0m [${new Date().toISOString()}] ${msg}`,
    );
    if (error) {
      console.error(error);
    }
  },
};
