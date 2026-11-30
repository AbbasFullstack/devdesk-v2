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
    const withFile = fileText ? [...newMsgs, { role: "system", content: "File: " + fileName + "\n" + fileText }] : newMsgs;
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
    <main style={{ background: "#F0F2F5", minHeight: "100vh", fontFamily: "system-ui", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "white", padding: "14px 20px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #ddd" }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(90deg,#22D3EE,#A78BFA)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800 }}>D</div>
        <div><b>DevDesk AI</b><div style={{ fontSize: 12, color: "green" }}>● Online - 5 Providers Connected</div></div>
      </div>
      <div style={{ flex: 1, padding: 16, maxWidth: 700, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
        {msgs.length === 0 && <div style={{ textAlign: "center", color: "#666", marginTop: 60 }}><h2>Ask your code.</h2><p>File upload karo, phir sawal pucho.</p></div>}
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ background: m.role === "user" ? "#0084FF" : "white", color: m.role === "user" ? "white" : "black", padding: "10px 14px", borderRadius: 18, maxWidth: "80%", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
              <div>{m.content}</div>
              {m.evidence && <div style={{ marginTop: 8, background: "#0D1117", color: "#22D3EE", padding: 8, borderRadius: 8, fontSize: 12 }}>Evidence: {m.evidence}</div>}
            </div>
          </div>
        ))}
        {loading && <div style={{ background: "white", padding: "10px 14px", borderRadius: 18, width: 120 }}>AI likh raha hai...</div>}
      </div>
      <div style={{ background: "white", padding: 12, borderTop: "1px solid #ddd" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", gap: 8, alignItems: "center" }}>
          <label style={{ background: "#F0F2F5", padding: "10px 14px", borderRadius: 20, cursor: "pointer", fontSize: 14 }}>📎 {fileName ? fileName : "File"}</label>
          <input type="file" onChange={upload} style={{ display: "none" }} id="fileInput" />
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="AI se pucho..." style={{ flex: 1, padding: 12, borderRadius: 20, border: "1px solid #ddd", outline: "none" }} onKeyDown={(e) => e.key === "Enter" && send()} />
          <button onClick={send} style={{ background: "#0084FF", color: "white", border: "none", width: 44, height: 44, borderRadius: "50%", fontSize: 18 }}>➤</button>
        </div>
      </div>
    </main>
  );
}
