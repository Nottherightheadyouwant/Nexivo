# Nexivo WhatsApp bot

This folder is the WhatsApp auto-reply bot. It is deployed separately from the website
(on Render, using `render.yaml` in the project root) so the website build stays small and fast.

## Run locally

```bash
cd bot
npm install
npm start
```

Open http://localhost:3000 and scan the QR code with WhatsApp (Linked devices).

## Notes

- The bot reads prices and answers from `../public/nexivo-ai-knowledge.json`.
- It uses `whatsapp-web.js`, which automates WhatsApp Web. This is not an official WhatsApp API
  and goes against WhatsApp's terms, so the number can be restricted or banned. For a long-term
  setup, the official WhatsApp Business Platform (Cloud API) is the safe option.
- On Render's free plan the login session is lost on every redeploy or restart, so you will need
  to scan the QR code again. Free instances also sleep when idle.
