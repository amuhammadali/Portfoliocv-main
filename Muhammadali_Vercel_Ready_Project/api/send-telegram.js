// Vercel Serverless Function: Telegramga to'g'ridan-to'g'ri xabar yuborish
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Faqat POST so‘rov qabul qilinadi' });
  }

  try {
    const { name, phone, message } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({ success: false, message: 'Ism va telefon raqami kiritilishi shart!' });
    }

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "8845350261:AAGpV_dnl8pQ9mOaRFRunxzmVc4rGuGvQzk";
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!CHAT_ID) {
      return res.status(500).json({
        success: false,
        message: "TELEGRAM_CHAT_ID sozlanmagan. Vercel Settings -> Environment Variables bo'limida TELEGRAM_CHAT_ID ni kiriting."
      });
    }

    const text = '📬 <b>Portfolio Saytidan Yangi Xabar:</b>\n\n' +
                 '👤 <b>Ism:</b> ' + name + '\n' +
                 '📞 <b>Aloqa:</b> ' + phone + '\n' +
                 '💬 <b>Xabar:</b> ' + (message || 'Mavjud emas') + '\n\n' +
                 '⏰ <i>Vaqt: ' + new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' }) + '</i>';

    const response = await fetch('https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text,
        parse_mode: 'HTML'
      })
    });

    const data = await response.json();

    if (data.ok) {
      return res.status(200).json({ success: true, message: 'Xabaringiz muvaffaqiyatli yetib bordi!' });
    } else {
      return res.status(500).json({ success: false, error: data.description });
    }
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
