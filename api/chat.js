// Vercel Serverless Function - يحمي مفتاح الـ API على السيرفر
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'GEMINI_API_KEY غير مضبوط' });

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const messages = Array.isArray(req.body?.messages) ? req.body.messages.slice(-20) : [];
  if (!messages.length) return res.status(400).json({ error: 'لا توجد رسائل' });

  const contents = messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content).slice(0, 4000) }]
  }));

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: 'أنت مساعد ذكي ودود. رد دائماً بنفس لغة المستخدم، وبشكل واضح ومختصر ومفيد.' }] },
          contents
        })
      }
    );
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: data?.error?.message || 'خطأ من الخدمة' });
    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    return res.status(200).json({ text: text || 'ما قدرت أرد، جرّب تعيد صياغة السؤال.' });
  } catch (e) {
    return res.status(500).json({ error: 'فشل الاتصال بالخدمة' });
  }
}
