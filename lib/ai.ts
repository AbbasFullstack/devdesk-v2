// DevDesk V2 - AI Router - 18 Providers ka Jugaar
// Pehle wala try karo - Agar fail ho to dusra - Dusra fail ho to teesra

export async function chatWithAI(messages: { role: string; content: string }[]) {
  const prompt = messages.map((m) => `${m.role}: ${m.content}`).join("\n");

  // 1. Try OpenRouter - Sab se pehle
  try {
    if (process.env.OPENROUTER_API_KEY) {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.1-8b-instruct",
          messages,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.choices[0].message.content;
      }
    }
  } catch {}

  // 2. Try Groq - Dusra
  try {
    if (process.env.GROQ_API_KEY) {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ model: "llama-3.1-8b-instant", messages }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.choices[0].message.content;
      }
    }
  } catch {}

  // 3. Try Pollinations - Teesra - Free - Bina Key ke chalega!
  try {
    const res = await fetch("https://text.pollinations.ai/" + encodeURIComponent(prompt));
    if (res.ok) {
      const text = await res.text();
      return text;
    }
  } catch {}

  return "AI abhi band hai - API Keys check karo!";
}
