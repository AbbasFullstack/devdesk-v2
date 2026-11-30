"use client";
import { useState } from "react";
export default function ChatPage() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  async function send() {
    if (!input.trim()) return;
    const newMsgs = [...msgs, { role: "user", content: input }];
    setMsgs(newMsgs);
    setInput("");
    setLoading(true);
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMsgs }),
    });
    const data = await res.json();
    setMsgs([...newMsgs, { role: "assistant", content: data.reply, evidence: data.evidence }]);
    setLoading(false);
  }
  return (
    <main style={{ padding: 20, fontFamily: "system-ui", maxWidth: 600 }}>
      <h1>DevDesk V2 - AI Chat + RAG</h1>
      <div style={{ border: "1px solid #ccc", padding: 16, minHeight: 200, marginBottom: 10 }}>
        {msgs.length === 0 && <p>AI se pucho... Jese "Where is auth handled?"</p>}
        {msgs.map((m, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <p><b>{m.role === "user" ? "Tu: " : "AI: "}</b>{m.content}</p>
            {m.evidence && <p style={{ background: "#111827", color: "#22D3EE", padding: 8, fontSize: 13, borderRadius: 8 }}>Evidence: {m.evidence}</p>}
          </div>
        ))}
        {loading && <p>AI soch raha hai...</p>}
      </div>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="AI se pucho..." style={{ width: "70%", padding: 10 }} />
      <button onClick={send} style={{ padding: 10, marginLeft: 10 }}>Bhejo</button>
    </main>
  );
}
