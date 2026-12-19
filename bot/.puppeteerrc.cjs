const { join } = require('path');

/**
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
  // Keep Chrome inside the bot folder so Render keeps it between build and run.
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
};
