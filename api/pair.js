// Vercel serverless proxy. Secrets stay on the server, never in the browser.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const backend = String(process.env.BOT_BACKEND_URL || "").replace(/\/+$/, "");
  const token = String(process.env.PAIRING_API_TOKEN || "");
  if (!backend || !token) {
    return res.status(500).json({ ok: false, error: "Pairing service is not configured by the site owner." });
  }

  const number = String(req.body?.number || "").replace(/\D/g, "");
  if (!/^[1-9]\d{7,14}$/.test(number)) {
    return res.status(400).json({ ok: false, error: "Enter a valid WhatsApp number with country code." });
  }

  try {
    const upstream = await fetch(`${backend}/api/pair`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ number }),
      signal: AbortSignal.timeout(25000)
    });
    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.status).json(data);
  } catch (error) {
    return res.status(502).json({ ok: false, error: "Could not reach the bot server. Check its URL and status." });
  }
}
