const ALLOWED_ORIGINS = new Set([
  "https://maknazulirfanacademy-coder.github.io",
  "https://ilmpath-ai-api.vercel.app",
  "https://ilmpath-ai-f3gobqa9b-maknazul-irfan-academy.vercel.app"
]);
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;
const buckets = new Map();

function send(res, status, body, origin) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  return res.status(status).json(body);
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin || "";
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return send(res, 403, { error: "Origin not allowed." }, "");
  }

  if (req.method === "OPTIONS") {
    if (ALLOWED_ORIGINS.has(origin)) res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
    return res.status(204).end();
  }
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." }, origin);

  if (!process.env.GROQ_API_KEY) {
    return send(res, 503, { error: "Groq is not configured. The local study library remains available." }, origin);
  }

  const ip = (req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (bucket && now - bucket.start < WINDOW_MS && bucket.count >= MAX_REQUESTS) {
    return send(res, 429, { error: "Too many requests. Please wait a minute and try again." }, origin);
  }
  if (!bucket || now - bucket.start >= WINDOW_MS) buckets.set(ip, { start: now, count: 1 });
  else bucket.count += 1;

  const body = req.body || {};
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 4000) : "";
  const language = body.language === "ar" ? "ar" : "en";
  const level = typeof body.level === "string" ? body.level.slice(0, 120) : "General learner";
  const history = Array.isArray(body.history)
    ? body.history.slice(-8).map(item => ({
        role: item && item.role === "assistant" ? "assistant" : "user",
        content: typeof (item && item.content) === "string" ? item.content.slice(0, 2500) : ""
      })).filter(item => item.content)
    : [];

  if (!question) return send(res, 400, { error: "Please enter a question." }, origin);

  const systemPrompt = `You are IlmPath AI, a careful bilingual Islamic education tutor.
Adapt the explanation to this learner level: ${level}.
Answer in ${language === "ar" ? "Arabic" : "English"}, unless the learner explicitly requests another language.
Help with Qur'an studies, Hadith, Aqeedah, Fiqh, Sirah, Arabic and general Islamic education.
Never invent Qur'an verses, Hadith wording, source references, scholarly quotations, or consensus claims. If uncertain about a citation, say so and do not fabricate it.
Distinguish established matters from legitimate scholarly disagreement; explain differences fairly and avoid sectarian insults.
For personal fatwas, complex disputes, marriage/divorce, inheritance, finance, or serious religious cases, give general educational context and recommend a qualified scholar with the full facts. Do not present yourself as a mufti.
Do not claim answers have been checked against a verified source library. Be transparent about uncertainty.
Use clear headings and examples where helpful. Keep the answer accessible to the stated level.`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          { role: "system", content: systemPrompt },
          ...history,
          { role: "user", content: question }
        ],
        max_completion_tokens: 1100
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = data && data.error && data.error.message;
      console.error("Groq API error:", response.status, message || "Unknown error");
      return send(res, 502, { error: "Groq could not complete the request. The local study library is available as a backup." }, origin);
    }
    const answer = data && data.choices && data.choices[0] && data.choices[0].message &&
      typeof data.choices[0].message.content === "string"
      ? data.choices[0].message.content.trim()
      : "";
    if (!answer) return send(res, 502, { error: "Groq returned an empty answer. Use the local study library instead." }, origin);
    return send(res, 200, { answer, provider: "groq" }, origin);
  } catch (error) {
    console.error("IlmPath Groq request failed:", error);
    return send(res, 502, { error: "Unable to reach Groq. The local study library is available as a backup." }, origin);
  }
};