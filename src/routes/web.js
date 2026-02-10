const express = require('express');
const path = require('path');
const { PAGES_DIR } = require('../config/constants');

const router = express.Router();

const page = (filename) => path.join(PAGES_DIR, filename);

router.get('/', (req, res) => {
  res.sendFile(page('home.html'));
});

router.get('/support-groups', (req, res) => {
  res.sendFile(page('support-groups.html'));
});

router.get('/community-guidelines', (req, res) => {
  res.sendFile(page('community-guidelines.html'));
});

router.get('/crisis-resources', (req, res) => {
  res.sendFile(page('crisis-resources.html'));
});

// Backward-compatible status path
router.get('/api/status', (req, res) => {
  res.redirect(307, '/api/v1/status');
});

router.use((req, res) => {
  res.status(404).sendFile(page('404.html'));
});

module.exports = router;
