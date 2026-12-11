const app = require("./app");
const config = require("./utils/config");
const logger = require("./utils/logger");

app.listen(config.PORT, (error) => {
  if (error) {
    logger.error(error.message);
    process.exit(1);
  } else {
    logger.info(`Server running on port ${config.PORT}`);
  }
});
