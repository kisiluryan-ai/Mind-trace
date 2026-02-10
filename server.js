const express = require('express');
const { APP_NAME, PORT, PUBLIC_DIR } = require('./src/config/constants');
const webRoutes = require('./src/routes/web');
const apiRoutes = require('./src/routes/api');

const app = express();

app.use(express.json());
app.use(express.static(PUBLIC_DIR));
app.use('/api/v1', apiRoutes);
app.use(webRoutes);

app.listen(PORT, () => {
  console.log(`${APP_NAME} server running on http://localhost:${PORT}`);
});
