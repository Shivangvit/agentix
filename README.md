# 🏛 Agentix Property Dealers

**AI-Powered Property Agent Platform** — A luxury real estate CRM with an embedded AI consultant (Aria) powered by Claude.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## Overview

Agentix is a single-page application for property dealers operating in **Bangalore**, **Pune**, and **Gurugram**. It features:

- **Aria AI Agent** — Guided 10-step property consultation via Claude API
- **Lead CRM** — Auto-captures leads from conversation
- **Listings Database** — 14+ properties with filtering
- **Analytics Dashboard** — Live stats, agent assignments
- **Voice I/O** — Speech-to-text input + text-to-speech responses
- **WhatsApp-style Chat** — Bubbles, read receipts, quick-reply chips

## Tech Stack

- **Frontend:** Vanilla HTML / CSS / JS (zero frameworks, zero build step)
- **AI:** Anthropic Claude API (`claude-sonnet-4-20250514`)
- **Voice:** Web Speech API (recognition + synthesis)
- **Fonts:** Google Fonts (Cormorant Garamond + DM Sans)

## Project Structure

```
agentix/
├── index.html          # Main HTML shell
├── css/
│   └── styles.css      # All styles
├── js/
│   ├── app.js          # App initialization & state
│   ├── chat.js         # Chat UI & message handling
│   ├── api.js          # Anthropic API integration
│   ├── leads.js        # Lead CRM logic
│   ├── listings.js     # Listings database & rendering
│   ├── dashboard.js    # Analytics & agents
│   ├── flow.js         # Conversation flow tracker
│   └── voice.js        # Speech recognition & synthesis
├── .gitignore
├── LICENSE
└── README.md
```

## Quick Start

1. Clone the repo:
   ```bash
   git clone https://github.com/YOUR_USERNAME/agentix.git
   cd agentix
   ```

2. Open in browser:
   ```bash
   # Any local server works. Examples:
   npx serve .
   # or
   python3 -m http.server 8000
   # or just open index.html directly
   ```

3. Enter your [Anthropic API key](https://console.anthropic.com/) in the top bar.

4. Start chatting with Aria.

## Configuration

| Setting | Location | Default |
|---------|----------|---------|
| API Key | Top bar input → saved to `localStorage` | — |
| Voice output | 🔇 toggle in header | Off |
| Model | `js/api.js` → `MODEL` | `claude-sonnet-4-20250514` |
| Max tokens | `js/api.js` → `MAX_TOKENS` | `600` |

## Cities & PIN Codes

**Bangalore:** Koramangala (560034), Whitefield (560066), Indiranagar (560038), HSR Layout (560102), Electronic City (560100), Marathahalli (560037), Hebbal (560024), JP Nagar (560078), Jayanagar (560041), MG Road (560001)

**Pune:** Koregaon Park (411001), Baner (411045), Hinjewadi (411057), Kharadi (411014), Hadapsar (411028), Aundh (411007), Wakad (411057), Viman Nagar (411014), Kothrud (411038), Magarpatta (411013)

**Gurugram:** Cyber City (122002), Sohna Road (122018), Sector 56 (122011), Golf Course Rd (122002), MG Road (122001), Manesar (122051), DLF Phase 1 (122002), Sector 65 (122018), Udyog Vihar (122016), New Gurugram (122004)

## License

MIT
