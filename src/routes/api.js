const express = require('express');

const router = express.Router();

const notImplemented = (feature) => ({
  status: 'not-implemented',
  feature,
  message: 'This endpoint is a placeholder for the next build phase.'
});

// Health/status placeholder
router.get('/status', (req, res) => {
  res.json({
    app: 'SoulTalk',
    backend: 'online',
    database: 'not-configured-yet',
    mode: 'foundation'
  });
});

// Next-step placeholders
router.post('/auth/anonymous-session', (req, res) => {
  res.status(501).json(notImplemented('anonymous-authentication'));
});

router.get('/stories', (req, res) => {
  res.status(501).json(notImplemented('stories-feed-with-database'));
});

router.post('/stories', (req, res) => {
  res.status(501).json(notImplemented('create-story-with-database'));
});

router.get('/support-groups', (req, res) => {
  res.status(501).json(notImplemented('support-groups-list-and-membership'));
});

router.post('/support-groups/:groupId/posts', (req, res) => {
  res.status(501).json(notImplemented('support-group-posting-and-commenting'));
});

router.post('/moderation/reports', (req, res) => {
  res.status(501).json(notImplemented('moderation-reporting-system'));
});

router.get('/crisis-resources', (req, res) => {
  res.status(501).json(notImplemented('dynamic-crisis-resources-integration'));
});

module.exports = router;
