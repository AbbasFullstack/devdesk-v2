"use client";
import { useState } from "react";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role: "user", content: input }];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMsgs }),
    });
    const data = await res.json();
    setMessages([...newMsgs, { role: "assistant", content: data.reply }]);
    setLoading(false);
  }

  return (
    <main style={{ padding: 40, fontFamily: "system-ui", maxWidth: 600 }}>
      <h1>DevDesk V2 - AI Chat</h1>
      <div style={{ border: "1px solid #ccc", padding: 16, minHeight: 200, marginBottom: 10 }}>
        {messages.length === 0 && <p>AI se kuch pucho... Jaise "Python kya hai?"</p>}
        {messages.map((m, i) => (
          <p key={i}><b>{m.role === "user" ? "Tu: " : "AI: "}</b>{m.content}</p>
        ))}
        {loading && <p>AI soch raha hai...</p>}
      </div>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="AI se pucho..." style={{ width: "70%", padding: 10 }} />
      <button onClick={send} style={{ padding: 10, marginLeft: 10 }}>Bhejo</button>
    </main>
  );
}
