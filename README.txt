BROKEN HACKER MD — Simple Vercel Pairing Page

The page now asks for ONLY the WhatsApp number. The backend URL and API secret
are stored as Vercel environment variables and are not shown to visitors.

1) Deploy this folder/repository to Vercel.
2) In Vercel → Project → Settings → Environment Variables, add:
   BOT_BACKEND_URL = https://YOUR-RUNNING-BOT-PANEL-DOMAIN
   PAIRING_API_TOKEN = the same long secret configured on your bot host
   Do not add /api/pair to BOT_BACKEND_URL.
3) On the Node.js bot host, set:
   PAIRING_API_TOKEN = the exact same secret (at least 24 characters)
   PAIRING_ALLOWED_ORIGIN = https://YOUR-VERCEL-DOMAIN.vercel.app
   Keep the existing PORT setting supplied by your host.
4) Restart/redeploy the bot and redeploy the Vercel project after setting its variables.

Important:
- The bot must be running and its pairing API must be reachable at
  https://YOUR-BOT-DOMAIN/api/pair.
- Keep PAIRING_API_TOKEN private. Never put it in index.html or public GitHub code.
- Pairing codes and WhatsApp auth/session files are sensitive. Do not share them.
