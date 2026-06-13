import app from "./app.js";
import conf from "./config/index.js";
import { logger } from "./utils/index.js";

const port = conf.PORT;

app.listen(port, () => {
  logger.info(`Server running at http://localhost:${port}`);
});
