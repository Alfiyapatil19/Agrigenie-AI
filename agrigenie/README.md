# 🌱 AgriGenie – AI Farming Assistant

> Powered by **IBM watsonx Orchestrate** · Built with Node.js + Express

---

## Project Structure

```
agrigenie/
├── server.js              ← Express server (entry point)
├── package.json
├── .env.example           ← Copy to .env and fill in your credentials
├── routes/
│   ├── config.js          ← GET /api/config  – serves watsonx config to frontend
│   └── chat.js            ← POST /api/chat   – optional server-side chat proxy
└── public/                ← Static frontend (served by Express)
    ├── index.html
    ├── style.css
    └── app.js             ← Fetches config, loads wxoLoader, inits chat widget
```

---

## Quick Start

### 1. Install dependencies

```bash
cd agrigenie
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Open `.env` — all values are pre-filled with your IBM watsonx credentials.  
Optionally add your `IBM_API_KEY` if you want server-side chat proxying.

### 3. Run the server

```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

### 4. Open in browser

```
http://localhost:3000
```

---

## API Endpoints

| Method | Path         | Description                                              |
|--------|--------------|----------------------------------------------------------|
| GET    | `/api/config` | Returns watsonx Orchestrate embed config (JSON)         |
| POST   | `/api/chat`   | Server-side proxy to watsonx agent (requires API key)   |
| GET    | `/api/health` | Health check – returns `{ status: "ok" }`               |
| GET    | `*`           | Serves `public/index.html` (catch-all for SPA routing)  |

---

## How it Works

```
Browser                    Express Server              IBM watsonx
  │                             │                           │
  │── GET /api/config ─────────>│                           │
  │<── { hostURL, agentId… } ───│                           │
  │                             │                           │
  │── loads wxoLoader.js ────────────────────────────────> │
  │<── chat widget renders ──────────────────────────────── │
  │                             │                           │
  │  [user types message]        │                           │
  │<──────── widget handles chat directly ────────────────> │
```

The frontend **fetches config from your backend** (so secrets stay server-side),  
then the IBM watsonx embed widget handles the chat directly with IBM's cloud.

---

## Environment Variables

| Variable                | Description                               |
|-------------------------|-------------------------------------------|
| `PORT`                  | Server port (default: 3000)               |
| `WXO_HOST_URL`          | IBM watsonx Orchestrate host URL          |
| `WXO_ORCHESTRATION_ID`  | Your orchestration ID                     |
| `WXO_DEPLOYMENT_PLATFORM` | `ibmcloud`                              |
| `WXO_CRN`               | IBM Cloud Resource Name                   |
| `WXO_AGENT_ID`          | Your watsonx agent ID                     |
| `IBM_API_KEY`           | IBM Cloud API key (optional, for proxy)   |

---

## License

MIT © AgriGenie
