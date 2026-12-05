// Vercel Serverless Function: forwards portfolio contact-form messages to Telegram.
// Secrets live ONLY in Vercel Environment Variables:
//   TELEGRAM_BOT_TOKEN  – bot token from @BotFather
//   TELEGRAM_CHAT_ID    – chat / user id that receives the messages
// Request:  POST { name, phone, message, website? }   (website = honeypot, must be empty)
// Response: { success: boolean, message?: string }

const LIMITS = { name: 80, phone: 80, message: 2000 };

// Basic in-memory rate limit (best-effort; resets on cold start).
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Only POST requests are accepted.' });
  }

  try {
    let body = req.body || {};
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch { body = {}; }
    }

    // Honeypot: real users never fill this hidden field.
    if (body.website) {
      return res.status(200).json({ success: true, message: 'OK' });
    }

    const name = clean(body.name, LIMITS.name);
    const phone = clean(body.phone, LIMITS.phone);
    const message = clean(body.message, LIMITS.message);

    if (name.length < 2 || phone.length < 3) {
      return res.status(400).json({ success: false, message: 'Name and phone / Telegram username are required.' });
    }

    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
    if (rateLimited(ip)) {
      return res.status(429).json({ success: false, message: 'Too many requests. Please try again later.' });
    }

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
      console.error('send-telegram: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured');
      return res.status(500).json({ success: false, message: 'The contact service is not configured yet. Please write on Telegram.' });
    }

    const time = new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' });
    const text =
      '📬 <b>Portfolio Saytidan Yangi Xabar:</b>\n\n' +
      '👤 <b>Ism:</b> ' + escapeHtml(name) + '\n' +
      '📞 <b>Aloqa:</b> ' + escapeHtml(phone) + '\n' +
      '💬 <b>Xabar:</b> ' + (message ? escapeHtml(message) : 'Mavjud emas') + '\n\n' +
      '⏰ <i>Vaqt: ' + escapeHtml(time) + '</i>';

    const response = await fetch('https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: 'HTML', disable_web_page_preview: true })
    });

    const data = await response.json();

    if (data.ok) {
      return res.status(200).json({ success: true, message: 'Message delivered.' });
    }

    console.error('send-telegram: Telegram API error', data.description);
    return res.status(502).json({ success: false, message: 'Telegram could not deliver the message. Please try again.' });
  } catch (error) {
    console.error('send-telegram: unexpected error', error);
    return res.status(500).json({ success: false, message: 'Unexpected server error. Please try again.' });
  }
}
