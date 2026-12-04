BROKEN HACKER MD — VERCEL PAIRING WEBSITE

Deploy this folder to Vercel as its own project. It contains index.html, api/pair.js, and broken-logo.png.

Vercel Project Settings > Environment Variables:
BOT_BACKEND_URL = public HTTPS base URL of your KataBump Node backend (no trailing slash)
PAIRING_API_TOKEN = same secret configured on KataBump

Redeploy after adding/changing environment variables.

The website includes the WhatsApp channel link:
https://whatsapp.com/channel/0029VbEF8YaFMqrXonxq1g3m

KATABUMP BACKEND:
In the backend folder, configure .env beside index.js:
PAIRING_API_TOKEN=the_same_random_secret_at_least_24_chars
PAIRING_ALLOWED_ORIGIN=https://YOUR-VERCEL-DOMAIN.vercel.app
PORT=3000 (only if KataBump does not set PORT automatically)

Use the publicly reachable HTTPS address of the KataBump service for BOT_BACKEND_URL. Do not put the token in frontend files or expose .env/auth folders.
