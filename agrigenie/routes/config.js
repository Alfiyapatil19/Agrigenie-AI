const express = require('express');
const router  = express.Router();

/**
 * GET /api/config
 * Returns the watsonx Orchestrate embed configuration to the frontend.
 * Centralising it here means you only change .env – no frontend edits needed.
 */
router.get('/', (req, res) => {
  res.json({
    orchestrationID    : process.env.WXO_ORCHESTRATION_ID,
    hostURL            : process.env.WXO_HOST_URL,
    rootElementID      : 'root',
    deploymentPlatform : process.env.WXO_DEPLOYMENT_PLATFORM,
    crn                : process.env.WXO_CRN,
    chatOptions: {
      agentId: process.env.WXO_AGENT_ID
    }
  });
});

module.exports = router;
