export async function chatWithAI(messages: any[]) {
  const prompt = messages.map((m: any) => `${m.role}: ${m.content}`).join("\n");
  const tryFetch = async (url: string, key: string, model: string, extra: any = {}) => {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model, messages, ...extra }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      return data.choices?.[0]?.message?.content || null;
    } catch { return null; }
  };
  let out = null;
  if (process.env.OPENROUTER_API_KEY) {
    out = await tryFetch("https://openrouter.ai/api/v1/chat/completions", process.env.OPENROUTER_API_KEY, "meta-llama/llama-3.1-8b-instruct");
    if (out) return out;
  }
  if (process.env.GROQ_API_KEY) {
    out = await tryFetch("https://api.groq.com/openai/v1/chat/completions", process.env.GROQ_API_KEY, "llama-3.1-8b-instant");
    if (out) return out;
  }
  if (process.env.ORCAROUTER_API_KEY) {
    out = await tryFetch("https://api.orcarouter.com/v1/chat/completions", process.env.ORCAROUTER_API_KEY, "llama-3.1-8b-instant");
    if (out) return out;
  }
  if (process.env.FAST_ROUTER_API_KEY) {
    out = await tryFetch("https://api.fastrouter.ai/v1/chat/completions", process.env.FAST_ROUTER_API_KEY, "meta-llama/llama-3.1-8b-instruct");
    if (out) return out;
  }
  if (process.env.CLOUDFLARE_API_KEY && process.env.CLOUDFLARE_ACCOUNT_ID) {
    try {
      const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/meta/llama-3.1-8b-instruct`, {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ messages }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.result?.response) return data.result.response;
      }
    } catch {}
  }
  try {
    const res = await fetch("https://text.pollinations.ai/" + encodeURIComponent(prompt));
    if (res.ok) return await res.text();
  } catch {}
  return "AI abhi band hai - API Keys check karo!";
}
