const path = require('path');

const ROOT_DIR = path.join(__dirname, '..', '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const PAGES_DIR = path.join(PUBLIC_DIR, 'pages');

module.exports = {
  APP_NAME: 'SoulTalk',
  PORT: process.env.PORT || 3000,
  PUBLIC_DIR,
  PAGES_DIR
};
