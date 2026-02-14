const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const publicDir = path.join(__dirname, 'public');
const pagesDir = path.join(publicDir, 'pages');

app.use(express.static(publicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(pagesDir, 'home.html'));
});

app.get('/support-groups', (req, res) => {
  res.sendFile(path.join(pagesDir, 'support-groups.html'));
});

app.get('/community-guidelines', (req, res) => {
  res.sendFile(path.join(pagesDir, 'community-guidelines.html'));
});

app.get('/crisis-resources', (req, res) => {
  res.sendFile(path.join(pagesDir, 'crisis-resources.html'));
});

app.get('/api/status', (req, res) => {
  res.json({
    app: 'SoulTalk',
    backend: 'online',
    database: 'not-configured-yet'
  });
});

app.listen(PORT, () => {
  console.log(`SoulTalk server running on http://localhost:${PORT}`);
});
