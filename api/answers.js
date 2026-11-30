// Vercel serverless endpoint for optional AI-generated answer candidates.
// Set OPENAI_API_KEY in the deployment environment; never put the key in browser code.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'AI answer service is not configured' });

  const { category, question, knownAnswers } = req.body || {};
  if (typeof category !== 'string' || category.length > 80 || typeof question !== 'string' || question.length > 180) {
    return res.status(400).json({ error: 'Invalid prompt' });
  }
  const known = Array.isArray(knownAnswers) ? knownAnswers.filter(a => typeof a === 'string').slice(0, 40) : [];

  try {
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: 'You generate concise, factual answer candidates for a family-friendly trivia word game. Return JSON exactly as {"answers":["..."]}. Give at most 25 distinct answers that directly satisfy the category and question. Do not include explanations, duplicates, unsafe content, or answers that are merely related.' },
          { role: 'user', content: JSON.stringify({ category, question, alreadyAccepted: known, request: 'Suggest additional valid answers not already listed.' }) }
        ]
      })
    });
    if (!upstream.ok) return res.status(502).json({ error: 'AI provider request failed' });
    const result = await upstream.json();
    const parsed = JSON.parse(result.choices?.[0]?.message?.content || '{}');
    const answers = Array.isArray(parsed.answers)
      ? [...new Set(parsed.answers.filter(a => typeof a === 'string').map(a => a.trim()).filter(a => a.length > 0 && a.length <= 60))].slice(0, 25)
      : [];
    return res.status(200).json({ answers });
  } catch {
    return res.status(502).json({ error: 'Could not generate answers' });
  }
}
