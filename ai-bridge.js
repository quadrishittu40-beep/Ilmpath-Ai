(() => {
  "use strict";

  const API_URL = location.hostname.endsWith("github.io")
    ? "https://ilmpath-ai-api.vercel.app/api/chat"
    : "/api/chat";
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");
  const sendButton = form?.querySelector('button[type="submit"]');
  const conversation = [];

  if (!form || !input || !messages) return;

  function updateTutorLabels() {
    const isArabic = document.documentElement.lang === "ar";
    const mode = document.querySelector('[data-i18n="demoAssistant"]');
    const note = document.querySelector(".demo-note");
    if (mode) mode.textContent = isArabic ? "معلم ذكي · متصل" : "AI tutor · Connected";
    if (note) note.textContent = isArabic
      ? "مساعد تعليمي بالذكاء الاصطناعي. تحقق من الأدلة الشرعية، فهذه الخدمة ليست مصدرا للفتوى."
      : "AI learning support. Verify religious evidence; this service is not a source of fatwas.";
  }

  updateTutorLabels();
  document.getElementById("langBtn")?.addEventListener("click", () => {
    setTimeout(updateTutorLabels, 0);
  });

  function addChatMessage(type, content) {
    const row = document.createElement("div");
    row.className = `message ${type === "user" ? "user" : "assistant"}`;

    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.textContent = type === "user" ? "S" : "✧";

    const body = document.createElement("div");
    const label = document.createElement("small");
    label.textContent = type === "user" ? "YOU" : "ILMPATH AI";

    const paragraph = document.createElement("p");
    paragraph.textContent = content;

    body.append(label, paragraph);
    row.append(avatar, body);
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return row;
  }

  document.addEventListener("submit", async (event) => {
    if (event.target !== form) return;

    // Stop the old scripted demo handler in app.js.
    event.preventDefault();
    event.stopImmediatePropagation();

    const question = input.value.trim();
    if (!question) return;

    input.value = "";
    addChatMessage("user", question);
    conversation.push({ role: "user", content: question });

    if (sendButton) sendButton.disabled = true;
    const waiting = addChatMessage(
      "assistant",
      document.documentElement.lang === "ar" ? "جارٍ إعداد الإجابة..." : "Preparing your answer..."
    );

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          language: document.documentElement.lang === "ar" ? "ar" : "en",
          level: document.getElementById("levelSelect")?.value || "General learner",
          history: conversation.slice(-9, -1)
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "The AI service is temporarily unavailable.");
      }
      if (typeof result.answer !== "string" || !result.answer.trim()) {
        throw new Error("The AI service returned an empty answer. Please try again.");
      }

      waiting.remove();
      addChatMessage("assistant", result.answer);
      conversation.push({ role: "assistant", content: result.answer });
    } catch (error) {
      waiting.remove();
      addChatMessage(
        "assistant",
        error.message || "Unable to connect to IlmPath AI. Please check your connection and try again."
      );
    } finally {
      if (sendButton) sendButton.disabled = false;
      input.focus();
    }
  }, true);
})();
