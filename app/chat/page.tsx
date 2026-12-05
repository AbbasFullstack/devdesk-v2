"use client";
import { useState, useEffect } from "react";
export default function ChatPage() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileText, setFileText] = useState("");
  const [repo, setRepo] = useState("");
  const [repoFiles, setRepoFiles] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [dark, setDark] = useState(true);
  useEffect(() => { const tok = localStorage.getItem("devdesk-token"); if (tok == null || tok == "") { window.location.href = "/login"; return; }
    const u2 = JSON.parse(localStorage.getItem("devdesk-user") || "{}"); if (u2.email) { fetch("/api/history?email=" + u2.email).then(r => r.json()).then(d => { if (d.chats && d.chats.length > 0) setHistory(d.chats.map((c: any) => ({ title: c.title, msgs: c.msgs, time: "" }))); }); } const h = localStorage.getItem("devdesk-history");
    if (h) setHistory(JSON.parse(h));
  }, []);
  function saveHistory(newMsgs: any[]) {
    const title = newMsgs[0]?.content?.slice(0, 30) || "New Chat";
    const nh = [{ title, msgs: newMsgs, time: new Date().toLocaleTimeString() }, ...history].slice(0, 10);
    setHistory(nh);
    localStorage.setItem("devdesk-history", JSON.stringify(nh)); const u = JSON.parse(localStorage.getItem("devdesk-user") || "{}"); fetch("/api/history", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: u.email, title, msgs: newMsgs }) });
  }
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
  async function loadRepo() {
    if (!repo.trim()) return;
    const api = "/api/" + "git" + "hub";
    const res = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ repo }) });
    const data = await res.json();
    if (data.files) { setRepoFiles(data.files); setFileText("Repo Files: " + data.files.map((f: any) => f.path).join(", ")); }
  }
  async function loadFile(f: any) {
    const api2 = "/api/" + "git" + "hub";
    const r = await fetch(api2, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ repo, file: f.path }) });
    const d = await r.json();
    if (d.text) { setFileName(f.name); setFileText(d.text); }
  }
  async function send() {
    if (!input.trim()) return;
    const newMsgs = [...msgs, { role: "user", content: input }];
    setMsgs(newMsgs);
    setInput("");
    setLoading(true);
    const withFile = fileText ? [...newMsgs, { role: "system", content: "File: " + fileName + " Repo: " + repo + "\n" + fileText }] : newMsgs;
    const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: withFile }) });
    const data = await res.json();
    const finalMsgs = [...newMsgs, { role: "assistant", content: data.reply, evidence: data.evidence }];
    setMsgs(finalMsgs);
    saveHistory(finalMsgs);
    setLoading(false);
  }
  const bg = dark ? "#0D1117" : "#F0F2F5";
  const card = dark ? "#161B22" : "white";
  const text = dark ? "white" : "black";
  return (
    <main style={{ background: bg, color: text, minHeight: "100vh", fontFamily: "system-ui", display: "flex" }}>
      <div style={{ width: 240, background: dark ? "#010409" : "#111827", color: "white", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(90deg,#22D3EE,#A78BFA)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>D</div><b>DevDesk AI</b></div>
        <button onClick={() => { setMsgs([]); setFileText(""); setFileName(""); setRepoFiles([]); }} style={{ background: "#22D3EE", color: "black", border: "none", padding: "10px", borderRadius: 10, fontWeight: 700 }}>+ New Chat</button>
        <div style={{ fontSize: 12, color: "#9CA3AF" }}>HISTORY</div>
        {history.map((h: any, i: number) => (
          <button key={i} onClick={() => setMsgs(h.msgs)} style={{ background: "transparent", color: "white", border: "1px solid #333", padding: "8px", borderRadius: 8, textAlign: "left", fontSize: 13 }}>{h.title}</button>
        ))}
        {history.length === 0 && <div style={{ fontSize: 12, color: "#9CA3AF" }}>No history yet</div>}
        <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }} style={{ background: "#EF4444", color: "white", border: "none", padding: "10px", borderRadius: 10 }}>Logout</button><button onClick={() => setDark(!dark)} style={{ marginTop: "auto", background: "#222", color: "white", border: "none", padding: "10px", borderRadius: 10 }}>{dark ? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ background: card, padding: "14px 20px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #333" }}>
          <div><b>DevDesk AI</b><div style={{ fontSize: 12, color: "green" }}>● Online - Repo Import Ready</div></div>
        </div>
        <div style={{ background: card, padding: 12, borderBottom: "1px solid #333", display: "flex", gap: 8 }}>
          <input value={repo} onChange={(e) => setRepo(e.target.value)} placeholder="Repo - AbbasFullstack/devdesk-v2" style={{ flex: 1, padding: 10, borderRadius: 20, border: "1px solid #444", background: dark ? "#0D1117" : "white", color: text }} />
          <button onClick={loadRepo} style={{ background: "#22D3EE", color: "black", border: "none", padding: "10px 16px", borderRadius: 20, fontWeight: 700 }}>Import</button>
        </div>
        {repoFiles.length > 0 && <div style={{ background: card, padding: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>{repoFiles.map((f: any) => (<button key={f.path} onClick={() => loadFile(f)} style={{ padding: "6px 10px", borderRadius: 12, border: "1px solid #444", background: dark ? "#0D1117" : "#F0F2F5", color: text }}>{f.name}</button>))}</div>}
        <div style={{ flex: 1, padding: 16, maxWidth: 700, width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", gap: 10, overflowY: "auto" }}>
          {msgs.length === 0 && <div style={{ textAlign: "center", color: "#888", marginTop: 40 }}><h2>Ask your code.</h2><p>Repo import karo ya File upload karo.</p></div>}
          {msgs.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{ background: m.role === "user" ? "#0084FF" : card, color: m.role === "user" ? "white" : text, padding: "10px 14px", borderRadius: 18, maxWidth: "80%", border: m.role === "user" ? "none" : "1px solid #333" }}>
                <div>{m.content}</div>
                {m.evidence && <div style={{ marginTop: 8, background: "#000", color: "#22D3EE", padding: 8, borderRadius: 8, fontSize: 12 }}>Evidence: {m.evidence}</div>}
              </div>
            </div>
          ))}
          {loading && <div style={{ background: card, padding: "10px 14px", borderRadius: 18, width: 140 }}>AI likh raha hai...</div>}
        </div>
        <div style={{ background: card, padding: 12, borderTop: "1px solid #333" }}>
          <div style={{ maxWidth: 700, margin: "0 auto", display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ background: dark ? "#0D1117" : "#F0F2F5", padding: "10px 14px", borderRadius: 20, cursor: "pointer", fontSize: 14, border: "1px solid #333" }}>📎 {fileName ? fileName : "File"}</label>
            <input type="file" onChange={upload} style={{ display: "none" }} id="fileInput" />
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="AI se pucho..." style={{ flex: 1, padding: 12, borderRadius: 20, border: "1px solid #444", outline: "none", background: dark ? "#0D1117" : "white", color: text }} onKeyDown={(e) => e.key === "Enter" && send()} />
            <button onClick={send} style={{ background: "#0084FF", color: "white", border: "none", width: 44, height: 44, borderRadius: "50%", fontSize: 18 }}>➤</button>
          </div>
        </div>
      </div>
    </main>
  );
}
