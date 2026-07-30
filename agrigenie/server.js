require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const path       = require('path');
const configRoute = require('./routes/config');
const chatRoute   = require('./routes/chat');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ────────────────────────────────────────────────────────────────
// GET /api/config  – returns watsonx config to the frontend (keeps secrets server-side)
app.use('/api/config', configRoute);

// POST /api/chat   – optional server-side proxy for watsonx REST calls
app.use('/api/chat', chatRoute);

// ── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'AgriGenie', timestamp: new Date().toISOString() });
});

// ── Catch-all: serve frontend for any unknown route ───────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  ✅  AgriGenie server running at http://localhost:${PORT}`);
  console.log(`  🌱  IBM watsonx host : ${process.env.WXO_HOST_URL}`);
  console.log(`  🤖  Agent ID         : ${process.env.WXO_AGENT_ID}\n`);
});
