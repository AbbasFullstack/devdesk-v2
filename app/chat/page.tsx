"use client";
import { useState } from "react";
export default function ChatPage() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileText, setFileText] = useState("");
  async function upload(e: any) {
    const f = e.target.files[0];
    if (!f) return;
    const form = new FormData();
    form.append("file", f);
    const res = await fetch("/api/upload", { method: "POST", body: form });
    const data = await res.json();
    setFileName(data.name);
    setFileText(data.text);
  }
  async function send() {
    if (!input.trim()) return;
    const newMsgs = [...msgs, { role: "user", content: input }];
    setMsgs(newMsgs);
    setInput("");
    setLoading(true);
    const withFile = fileText ? [...newMsgs, { role: "system", content: "Uploaded File: " + fileName + "\n" + fileText }] : newMsgs;
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: withFile }),
    });
    const data = await res.json();
    setMsgs([...newMsgs, { role: "assistant", content: data.reply, evidence: data.evidence }]);
    setLoading(false);
  }
  return (
    <main style={{ padding: 20, fontFamily: "system-ui", maxWidth: 600 }}>
      <h1>DevDesk V2 - AI Chat + Upload</h1>
      <input type="file" onChange={upload} style={{ marginBottom: 10 }} />
      {fileName && <p>File: {fileName} - Upload Ho Gaya!</p>}
      <div style={{ border: "1px solid #ccc", padding: 16, minHeight: 200, marginBottom: 10 }}>
        {msgs.length === 0 && <p>File upload karo, phir pucho...</p>}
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
