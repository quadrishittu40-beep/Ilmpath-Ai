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

  if (req.method !== "POST") {
    return send(res, 405, { error: "Method not allowed." }, origin);
  }

  if (!process.env.OPENAI_API_KEY) {
    return send(res, 503, { error: "The AI service is not configured yet. Please try again later." }, origin);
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
    ? body.history.slice(-8).map((item) => ({
        role: item && item.role === "assistant" ? "assistant" : "user",
        content: typeof (item && item.content) === "string" ? item.content.slice(0, 3000) : ""
      })).filter((item) => item.content)
    : [];

  if (!question) return send(res, 400, { error: "Please enter a question." }, origin);

  const instructions = `You are IlmPath AI, a careful bilingual Islamic education tutor.
Teach clearly and respectfully, adapting explanations to the learner's level: ${level}.
Respond in ${language === "ar" ? "Arabic" : "English"}, unless the learner explicitly requests another language.
Help with Qur'an studies, Hadith, Aqeedah, Fiqh, Sirah, Arabic and general Islamic education.
Never invent Qur'an verses, Hadith wording, source references, scholarly quotations, or consensus claims. If you cannot verify a citation, say so plainly and do not fabricate one.
Distinguish established matters from legitimate scholarly disagreement; explain differences fairly and avoid sectarian insults.
For personal fatwas, complex disputes, marriage/divorce, inheritance, finance, or serious religious cases, give general educational context and recommend asking a qualified scholar with the full facts. Do not present yourself as a mufti.
Do not claim that answers have been checked against a verified source library. Be transparent about uncertainty.
Use headings and examples when helpful. Keep the answer accessible to the stated level.`;

  try {
    const apiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-6-luna",
        instructions,
        input: [
          ...history.map((item) => ({ role: item.role, content: item.content })),
          { role: "user", content: question }
        ],
        max_output_tokens: 1200
      })
    });

    const data = await apiResponse.json().catch(() => ({}));
    if (!apiResponse.ok) {
      const message = data && data.error && data.error.message;
      console.error("OpenAI API error:", apiResponse.status, message || "Unknown error");
      return send(res, 502, { error: "The AI service could not complete the request. Please try again shortly." }, origin);
    }

    const answer = typeof data.output_text === "string" ? data.output_text.trim() : "";
    if (!answer) {
      const textParts = [];
      for (const item of data.output || []) {
        for (const part of item.content || []) {
          if (part.type === "output_text" && typeof part.text === "string") textParts.push(part.text);
        }
      }
      const fallback = textParts.join("\n").trim();
      if (!fallback) return send(res, 502, { error: "The AI service returned an empty answer. Please try again." }, origin);
      return send(res, 200, { answer: fallback }, origin);
    }
    return send(res, 200, { answer }, origin);
  } catch (error) {
    console.error("IlmPath tutor request failed:", error);
    return send(res, 502, { error: "Unable to connect to the AI service. Please try again." }, origin);
  }
};
