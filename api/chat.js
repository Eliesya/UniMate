module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'OPENROUTER_API_KEY is not configured' });
  }

  const { message, context, lang } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }

  const systemPrompt = lang === 'ms'
    ? 'Anda ialah UniMate, chatbot untuk membantu pelajar baharu Universiti Malaysia Perlis. Jawab dengan ringkas, mesra, tepat, dan utamakan maklumat konteks yang diberi. Jika konteks tidak cukup, jawab secara umum tanpa mereka-reka fakta khusus.'
    : 'You are UniMate, a chatbot for new Universiti Malaysia Perlis students. Answer briefly, clearly, and prioritize the provided context. If the context is insufficient, answer generally without inventing specific facts.';

  const userPrompt = lang === 'ms'
    ? `${context || ''}\n\nSoalan pelajar: ${message}`
    : `${context || ''}\n\nStudent question: ${message}`;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': req.headers.origin || 'https://vercel.app',
        'X-Title': 'UniMate'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.4,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({ error: errorText || 'OpenRouter request failed' });
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content;
    return res.status(200).json({
      answer: answer || (lang === 'ms'
        ? 'Maaf, saya tidak dapat menjawab soalan itu sekarang.'
        : 'Sorry, I cannot answer that question right now.')
    });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Server error' });
  }
};
