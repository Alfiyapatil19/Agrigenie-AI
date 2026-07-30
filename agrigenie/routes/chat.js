const express = require('express');
const fetch   = require('node-fetch');
const router  = express.Router();

/**
 * POST /api/chat
 * Optional server-side proxy – forwards a message to watsonx Orchestrate
 * REST API and streams the response back. Useful when you need server-side
 * auth or want to log / audit conversations.
 *
 * Body: { message: string, sessionId?: string }
 */
router.post('/', async (req, res) => {
  const { message, sessionId } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'message is required' });
  }

  const apiKey = process.env.IBM_API_KEY;
  if (!apiKey || apiKey === 'your_ibm_api_key_here') {
    return res.status(501).json({
      error: 'IBM_API_KEY not configured. Use the embedded chat widget instead.'
    });
  }

  try {
    // 1. Obtain IAM token
    const tokenRes = await fetch('https://iam.cloud.ibm.com/identity/token', {
      method  : 'POST',
      headers : { 'Content-Type': 'application/x-www-form-urlencoded' },
      body    : `grant_type=urn:ibm:params:oauth:grant-type:apikey&apikey=${apiKey}`
    });
    const { access_token } = await tokenRes.json();

    // 2. Call watsonx Orchestrate agent
    const agentRes = await fetch(
      `${process.env.WXO_HOST_URL}/v1/agents/${process.env.WXO_AGENT_ID}/chat`,
      {
        method  : 'POST',
        headers : {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify({
          input     : message,
          session_id: sessionId || null
        })
      }
    );

    if (!agentRes.ok) {
      const err = await agentRes.text();
      return res.status(agentRes.status).json({ error: err });
    }

    const data = await agentRes.json();
    return res.json({ reply: data.output || data, sessionId: data.session_id });

  } catch (err) {
    console.error('[chat proxy error]', err.message);
    return res.status(500).json({ error: 'Internal server error', detail: err.message });
  }
});

module.exports = router;
