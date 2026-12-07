"use client";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";

function CodeBlock({ className, children, inline, ...props }: any) {
  const [copied, setCopied] = useState(false);
  const language = className?.match(/language-(\w+)/)?.[1] || "code";
  const value = String(children).replace(/\n$/, "");
  if (inline) return <code className="inline-code" {...props}>{children}</code>;
  async function copyCode() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }
  return <div className="code-block"><div className="code-toolbar"><span>{language}</span><button onClick={copyCode}>{copied ? "Copied" : "Copy"}</button></div><pre><code className={className} {...props}>{children}</code></pre></div>;
}

function buildRepoTree(files: any[]) {
  const root: any[] = [];
  files.forEach((file) => {
    const parts = file.path.split("/").filter(Boolean);
    let level = root;
    parts.forEach((part: string, index: number) => {
      let node = level.find((item) => item.name === part);
      if (!node) {
        node = index === parts.length - 1 ? { name: part, type: "file", file } : { name: part, type: "folder", children: [] };
        level.push(node);
      }
      if (node.type === "folder") level = node.children;
    });
  });
  return root.sort((a, b) => a.type === b.type ? a.name.localeCompare(b.name) : a.type === "folder" ? -1 : 1);
}

function RepoTree({ nodes, expanded, toggle, onFile, parentPath = "" }: any) {
  return <div className="tree-list">{nodes.map((node: any) => {
    const nodePath = parentPath ? parentPath + "/" + node.name : node.name;
    const isOpen = expanded[nodePath];
    return <div key={nodePath}>
      {node.type === "folder" ? <button className="tree-row folder-row" onClick={() => toggle(nodePath)}><span className="tree-chevron">{isOpen ? "⌄" : "›"}</span><span className="folder-icon">▰</span><span>{node.name}</span></button> : <button className="tree-row file-row" onClick={() => onFile(node.file)}><span className="tree-chevron" /><span className="file-icon">▤</span><span>{node.name}</span></button>}
      {node.type === "folder" && isOpen && <div className="tree-children"><RepoTree nodes={node.children} expanded={expanded} toggle={toggle} onFile={onFile} parentPath={nodePath} /></div>}
    </div>;
  })}</div>;
}

function extractCodeDiff(content: string) {
  const blocks = [...content.matchAll(/```([\w+-]*)\n([\s\S]*?)```/g)].map((match) => ({ raw: match[0], language: match[1] || "code", code: match[2].replace(/\n$/, "") }));
  if (blocks.length < 2 || !/(old|before|current)/i.test(content) || !/(new|after|improved|suggested)/i.test(content)) return null;
  return { old: blocks[0], next: blocks[1], text: content.replace(blocks[0].raw, "").replace(blocks[1].raw, "") };
}

function DiffViewer({ diff }: any) {
  const [copied, setCopied] = useState(false);
  async function copyNew() {
    await navigator.clipboard.writeText(diff.next.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }
  return <div className="diff-viewer"><div className="diff-header"><span>Suggested code improvement</span><button onClick={copyNew}>{copied ? "Copied" : "Copy New"}</button></div><div className="diff-grid"><div className="diff-pane diff-old"><div className="diff-pane-label">Old · {diff.old.language}</div><pre>{diff.old.code}</pre></div><div className="diff-pane diff-new"><div className="diff-pane-label">New · {diff.next.language}</div><pre>{diff.next.code}</pre></div></div></div>;
}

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
  const [historyOpen, setHistoryOpen] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({});
  const [previewFile, setPreviewFile] = useState<any>(null);

  useEffect(() => { const tok = localStorage.getItem("devdesk-token"); if (tok == null || tok == "") { window.location.href = "/login"; return; }
    const u2 = JSON.parse(localStorage.getItem("devdesk-user") || "{}"); if (u2.email) { fetch("/api/history?email=" + u2.email).then(r => r.json()).then(d => { if (d.chats && d.chats.length > 0) setHistory(d.chats.map((c: any) => ({ id: c.id, title: c.title, msgs: c.msgs, time: "" }))); }); } const h = localStorage.getItem("devdesk-history");
    if (h) setHistory(JSON.parse(h));
  }, []);
  async function saveHistory(newMsgs: any[]) {
    const title = newMsgs[0]?.content?.slice(0, 30) || "New Chat";
    const u = JSON.parse(localStorage.getItem("devdesk-user") || "{}");
    const saved = await fetch("/api/history", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: u.email, title, msgs: newMsgs }) });
    const data = await saved.json();
    const nh = [{ id: data.id, title, msgs: newMsgs, time: new Date().toLocaleTimeString() }, ...history].slice(0, 10);
    setHistory(nh);
    localStorage.setItem("devdesk-history", JSON.stringify(nh));
  }
  async function deleteHistory(id: any, index: number) {
    if (id) await fetch("/api/history?id=" + encodeURIComponent(id), { method: "DELETE" });
    const next = history.filter((_, i) => i !== index);
    setHistory(next);
    localStorage.setItem("devdesk-history", JSON.stringify(next));
  }
  async function clearAllHistory() {
    if (!window.confirm("Are you sure?")) return;
    const u = JSON.parse(localStorage.getItem("devdesk-user") || "{}");
    if (u.email) await fetch("/api/history?email=" + encodeURIComponent(u.email), { method: "DELETE" });
    setHistory([]);
    setMsgs([]);
    localStorage.removeItem("devdesk-history");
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
    if (data.files) { setRepoFiles(data.files); setExpandedFolders({}); setFileText("Repo Files: " + data.files.map((f: any) => f.path).join(", ")); }
  }
  async function loadFile(f: any) {
    const api2 = "/api/" + "git" + "hub";
    const r = await fetch(api2, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ repo, file: f.path }) });
    const d = await r.json();
    if (d.text) { setFileName(f.name); setFileText(d.text); setPreviewFile({ name: f.name, path: f.path, text: d.text }); }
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
  function exportConversation() {
    if (msgs.length === 0 && repoFiles.length === 0) return;
    const title = msgs.find((m) => m.role === "user")?.content?.slice(0, 60) || "DevDesk AI Conversation";
    const importedFiles = repoFiles.length > 0 ? ["## Imported Repository Files", "", "Repository: " + repo, "", ...repoFiles.map((f: any) => "- " + f.path), ""] : [];
    const conversation = msgs.map((m) => ["## " + (m.role === "user" ? "User" : "AI"), "", "_" + new Date().toLocaleString() + "_", "", m.content, m.evidence ? "\n**Evidence:** " + m.evidence : "", ""].join("\n"));
    const markdown = ["# " + title, "", "Exported: " + new Date().toLocaleString(), "", ...importedFiles, ...conversation].join("\n");
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "devdesk-chat-" + new Date().toISOString().slice(0, 10) + ".md";
    link.click();
    URL.revokeObjectURL(url);
  }
  function askAboutFile() {
    if (!previewFile) return;
    setInput("Please explain this file and identify any important issues: " + previewFile.path);
  }
  const repoTree = buildRepoTree(repoFiles);
  const bg = dark ? "#08090d" : "#eef2f7";
  const card = dark ? "#10131b" : "white";
  const text = dark ? "#f8fafc" : "#101827";
  return (
    <main className={dark ? "chat-shell dark-mode" : "chat-shell light-mode"} style={{ background: bg, color: text }}>
      <style jsx global>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        .chat-shell { min-height: 100vh; display: flex; position: relative; overflow: hidden; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; transition: background .3s ease, color .3s ease; }
        .chat-shell::before { content: ""; position: fixed; width: 580px; height: 580px; left: 16%; top: 15%; border-radius: 50%; background: conic-gradient(from 90deg, rgba(34,197,94,.13), rgba(124,58,237,.18), rgba(37,99,235,.13), rgba(34,197,94,.13)); filter: blur(85px); pointer-events: none; }
        .chat-sidebar { width: 280px; flex: 0 0 280px; min-height: 100vh; display: flex; flex-direction: column; gap: 13px; padding: 20px 15px; position: relative; z-index: 2; background: rgba(7,8,12,.91); border-right: 1px solid rgba(255,255,255,.09); box-shadow: 20px 0 70px rgba(0,0,0,.2); backdrop-filter: blur(24px); }
        .light-mode .chat-sidebar { background: #111827; }
        .chat-brand { display: flex; align-items: center; gap: 10px; padding: 3px 6px 17px; border-bottom: 1px solid rgba(255,255,255,.09); }
        .brand-mark { width: 35px; height: 35px; display: grid; place-items: center; border-radius: 12px; color: #fff; font-weight: 900; background: linear-gradient(135deg, #22c55e, #7c3aed 57%, #2563eb); box-shadow: 0 0 26px rgba(124,58,237,.4); }
        .chat-brand strong { display: block; color: #fff; font-size: 14px; letter-spacing: -.03em; }.chat-brand small { display: block; margin-top: 3px; color: #778397; font-size: 10px; }
        .new-chat-button, .logout-button, .mode-button, .import-button, .send-button { border: 0; cursor: pointer; font: inherit; transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }.new-chat-button:hover, .logout-button:hover, .mode-button:hover, .import-button:hover, .send-button:hover { transform: scale(1.05); }.new-chat-button:active, .logout-button:active, .mode-button:active, .import-button:active, .send-button:active { transform: scale(.95); }
        .new-chat-button { width: 100%; padding: 12px; border-radius: 12px; color: #fff; font-size: 12px; font-weight: 800; background: linear-gradient(110deg, #16a34a, #7c3aed 60%, #2563eb); box-shadow: 0 10px 28px rgba(79,70,229,.23); }
        .sidebar-label { padding: 9px 7px 0; color: #64748b; font-size: 10px; font-weight: 800; letter-spacing: .18em; }
        .history-list { display: flex; flex-direction: column; gap: 7px; overflow: auto; }.history-button { padding: 10px; border: 1px solid rgba(255,255,255,.08); border-radius: 10px; color: #aeb8c7; background: rgba(255,255,255,.035); text-align: left; font-size: 11px; cursor: pointer; transition: transform .25s ease, border-color .25s ease, background .25s ease; }.history-button:hover { transform: translateX(3px); border-color: rgba(134,239,172,.35); background: rgba(124,58,237,.13); }.empty-history { padding: 4px 7px; color: #64748b; font-size: 11px; }.sidebar-spacer { flex: 1; }.logout-button, .mode-button { width: 100%; padding: 11px; border-radius: 11px; color: #d6deea; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.045); font-size: 11px; font-weight: 700; }.logout-button { color: #fda4af; border-color: rgba(244,63,94,.24); }.mode-button { margin-top: -4px; color: #a5b4fc; }
        .history-entry { display: flex; align-items: stretch; gap: 5px; }.history-entry .history-button { min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }.delete-history { width: 31px; flex: 0 0 31px; border: 1px solid rgba(244,63,94,.18); border-radius: 9px; color: #fb7185; background: rgba(244,63,94,.06); cursor: pointer; font-size: 14px; transition: transform .25s ease, background .25s ease, border-color .25s ease; }.delete-history:hover { transform: scale(1.06); border-color: rgba(251,113,133,.55); background: rgba(244,63,94,.17); }.clear-history { width: 100%; padding: 10px; border: 1px solid rgba(251,113,133,.22); border-radius: 10px; color: #fda4af; background: rgba(244,63,94,.06); cursor: pointer; font: inherit; font-size: 11px; font-weight: 800; transition: transform .25s ease, background .25s ease; }.clear-history:hover { transform: scale(1.03); background: rgba(244,63,94,.14); }
        .chat-main { min-width: 0; flex: 1; min-height: 100vh; display: flex; flex-direction: column; position: relative; z-index: 1; }.chat-topbar { min-height: 70px; display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: 14px clamp(16px, 4vw, 38px); border-bottom: 1px solid rgba(255,255,255,.08); background: rgba(12,14,20,.67); backdrop-filter: blur(20px); }.light-mode .chat-topbar, .light-mode .chat-composer { background: rgba(255,255,255,.8); border-color: rgba(15,23,42,.1); }.topbar-title b { display: block; font-size: 14px; }.topbar-title span { display: flex; align-items: center; gap: 6px; margin-top: 4px; color: #4ade80; font-size: 10px; }.status-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 12px #4ade80; }.topbar-meta { display: flex; align-items: center; gap: 9px; color: #788397; font-size: 11px; }.security-pill { padding: 7px 10px; border: 1px solid rgba(134,239,172,.18); border-radius: 99px; color: #86efac; background: rgba(34,197,94,.07); }
        .repo-bar { display: flex; gap: 9px; align-items: center; padding: 12px clamp(16px, 4vw, 38px); border-bottom: 1px solid rgba(255,255,255,.07); background: rgba(255,255,255,.025); }.repo-input, .message-input { min-width: 0; flex: 1; color: inherit; outline: none; border: 1px solid rgba(255,255,255,.12); background: rgba(0,0,0,.24); transition: border-color .25s ease, box-shadow .25s ease; }.repo-input:focus, .message-input:focus { border-color: rgba(167,139,250,.7); box-shadow: 0 0 0 3px rgba(124,58,237,.12); }.repo-input { padding: 10px 14px; border-radius: 11px; font-size: 12px; }.repo-input::placeholder, .message-input::placeholder { color: #69778c; }.import-button { padding: 10px 16px; border-radius: 11px; color: #fff; font-size: 11px; font-weight: 800; background: linear-gradient(110deg, #22c55e, #2563eb); box-shadow: 0 0 20px rgba(37,99,235,.2); }
        .repo-files { padding: 10px clamp(16px, 4vw, 38px); border-bottom: 1px solid rgba(255,255,255,.07); background: rgba(0,0,0,.12); }.tree-list { display: grid; gap: 2px; max-height: 210px; overflow: auto; }.tree-row { width: 100%; display: flex; align-items: center; gap: 7px; padding: 7px 9px; border: 0; border-radius: 7px; color: #aeb8c7; background: transparent; cursor: pointer; text-align: left; font: inherit; font-size: 11px; transition: color .2s ease, background .2s ease, transform .2s ease; }.tree-row:hover { color: #fff; background: rgba(124,58,237,.14); transform: translateX(2px); }.tree-chevron { width: 11px; color: #64748b; font-size: 15px; line-height: 1; }.folder-icon { color: #facc15; text-shadow: 0 0 10px rgba(250,204,21,.25); }.file-icon { color: #60a5fa; text-shadow: 0 0 10px rgba(96,165,250,.25); }.tree-children { padding-left: 17px; border-left: 1px solid rgba(167,139,250,.16); margin-left: 14px; }.export-wrap { display: inline-flex; margin-right: 8px; }.export-button { border: 1px solid rgba(134,239,172,.25); border-radius: 10px; padding: 8px 11px; color: #bbf7d0; background: rgba(34,197,94,.08); cursor: pointer; font: inherit; font-size: 11px; font-weight: 800; transition: transform .25s ease, background .25s ease, border-color .25s ease; }.export-button:hover { transform: scale(1.05); border-color: rgba(134,239,172,.6); background: rgba(34,197,94,.18); }.export-button:active { transform: scale(.95); }.export-button:disabled { cursor: not-allowed; opacity: .45; transform: none; }.file-preview { width: min(780px, calc(100% - 34px)); margin: 0 auto 4px; padding: 13px; border: 1px solid rgba(96,165,250,.24); border-radius: 13px; background: rgba(15,23,42,.66); box-shadow: 0 12px 25px rgba(0,0,0,.2); }.preview-heading { display: flex; align-items: center; justify-content: space-between; gap: 10px; color: #bfdbfe; font-size: 11px; font-weight: 800; }.preview-path { overflow: hidden; color: #64748b; font-size: 10px; text-overflow: ellipsis; white-space: nowrap; }.preview-code { max-height: 180px; margin: 10px 0; overflow: auto; padding: 11px; border-radius: 9px; color: #cbd5e1; background: #0b0d12; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; line-height: 1.55; white-space: pre-wrap; word-break: break-word; }.ask-file-button { padding: 8px 11px; border: 1px solid rgba(167,139,250,.3); border-radius: 9px; color: #ddd6fe; background: rgba(124,58,237,.14); cursor: pointer; font: inherit; font-size: 10px; font-weight: 800; transition: transform .25s ease, background .25s ease; }.ask-file-button:hover { transform: scale(1.04); background: rgba(124,58,237,.28); }
        .message-area { width: min(780px, calc(100% - 34px)); flex: 1; margin: 0 auto; padding: 28px 0 26px; display: flex; flex-direction: column; gap: 14px; overflow-y: auto; }.empty-state { margin: auto 0; padding: 42px 20px; text-align: center; }.empty-orb { width: 62px; height: 62px; display: grid; place-items: center; margin: 0 auto 18px; border: 1px solid rgba(167,139,250,.35); border-radius: 21px; color: #fff; font-size: 25px; background: linear-gradient(135deg, rgba(34,197,94,.24), rgba(124,58,237,.35), rgba(37,99,235,.26)); box-shadow: 0 0 45px rgba(124,58,237,.25); }.empty-state h2 { margin: 0; letter-spacing: -.04em; font-size: 27px; }.empty-state p { max-width: 390px; margin: 10px auto 0; color: #7d899b; font-size: 13px; line-height: 1.6; }.message-row { display: flex; animation: message-in .3s ease both; }.message-row.user { justify-content: flex-end; }.bubble { max-width: min(78%, 620px); padding: 13px 15px; border-radius: 18px; color: inherit; font-size: 13px; line-height: 1.6; box-shadow: 0 12px 28px rgba(0,0,0,.18); }.bubble.user-bubble { color: #fff; border: 1px solid rgba(134,239,172,.2); border-bottom-right-radius: 5px; background: linear-gradient(135deg, #15803d, #4c1d95 70%, #1d4ed8); }.bubble.ai-bubble { border: 1px solid rgba(255,255,255,.1); border-bottom-left-radius: 5px; background: rgba(255,255,255,.06); backdrop-filter: blur(14px); }.message-role { display: block; margin-bottom: 5px; color: #8793a5; font-size: 9px; font-weight: 900; letter-spacing: .14em; }.user-bubble .message-role { color: #bbf7d0; }.evidence-box { margin-top: 10px; padding: 9px 10px; border-left: 2px solid #4ade80; border-radius: 8px; color: #86efac; background: rgba(0,0,0,.35); font-size: 10px; }
        .markdown-body > :first-child { margin-top: 0; }.markdown-body > :last-child { margin-bottom: 0; }.markdown-body h1, .markdown-body h2, .markdown-body h3 { margin: 14px 0 7px; color: #f8fafc; letter-spacing: -.025em; }.markdown-body h1 { font-size: 21px; }.markdown-body h2 { font-size: 17px; }.markdown-body h3 { font-size: 14px; }.markdown-body p { margin: 8px 0; }.markdown-body ul, .markdown-body ol { margin: 8px 0; padding-left: 22px; }.markdown-body li { margin: 4px 0; }.markdown-body strong { color: #d9f99d; }.markdown-body a { color: #93c5fd; }.inline-code { padding: 2px 5px; border: 1px solid rgba(167,139,250,.2); border-radius: 5px; color: #d8b4fe; background: rgba(0,0,0,.35); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .9em; }.code-block { margin: 13px 0; overflow: hidden; border: 1px solid rgba(255,255,255,.12); border-radius: 11px; background: #1a1a1a; box-shadow: 0 10px 22px rgba(0,0,0,.25); }.code-toolbar { display: flex; align-items: center; justify-content: space-between; padding: 7px 10px; border-bottom: 1px solid rgba(255,255,255,.1); color: #86efac; background: #151515; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; text-transform: lowercase; }.code-toolbar button { padding: 4px 8px; border: 1px solid rgba(167,139,250,.3); border-radius: 6px; color: #c4b5fd; background: rgba(124,58,237,.13); cursor: pointer; font: inherit; font-size: 10px; }.code-block pre { margin: 0; overflow-x: auto; padding: 13px; background: #1a1a1a; }.code-block code { color: #e2e8f0; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.65; }.diff-viewer { margin: 13px 0; overflow: hidden; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; background: #101216; box-shadow: 0 12px 25px rgba(0,0,0,.25); }.diff-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; color: #cbd5e1; background: #15171d; font-size: 10px; font-weight: 800; }.diff-header button { padding: 5px 9px; border: 1px solid rgba(134,239,172,.3); border-radius: 7px; color: #bbf7d0; background: rgba(34,197,94,.1); cursor: pointer; font: inherit; font-size: 10px; }.diff-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: rgba(255,255,255,.1); }.diff-pane { min-width: 0; background: #0b0d12; }.diff-old { border-top: 2px solid #ef4444; }.diff-new { border-top: 2px solid #22c55e; }.diff-pane-label { padding: 7px 10px; color: #94a3b8; background: rgba(255,255,255,.035); font-size: 10px; font-weight: 800; }.diff-old .diff-pane-label { color: #fca5a5; }.diff-new .diff-pane-label { color: #86efac; }.diff-pane pre { max-height: 260px; margin: 0; overflow: auto; padding: 11px; color: #cbd5e1; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; line-height: 1.55; white-space: pre-wrap; word-break: break-word; }.diff-old pre { background: rgba(127,29,29,.15); }.diff-new pre { background: rgba(20,83,45,.15); }
        .typing { display: flex; align-items: center; gap: 8px; width: fit-content; padding: 12px 15px; border: 1px solid rgba(255,255,255,.1); border-radius: 17px; color: #8f9bad; background: rgba(255,255,255,.06); font-size: 11px; }.typing-dots { display: flex; gap: 4px; }.typing-dots i { width: 5px; height: 5px; border-radius: 50%; background: #a78bfa; animation: dot-bounce 1.1s infinite ease-in-out; }.typing-dots i:nth-child(2) { animation-delay: .15s; }.typing-dots i:nth-child(3) { animation-delay: .3s; }
        .chat-composer { padding: 13px clamp(16px, 4vw, 38px) 16px; border-top: 1px solid rgba(255,255,255,.08); background: rgba(12,14,20,.8); backdrop-filter: blur(20px); }.composer-inner { width: min(780px, 100%); margin: 0 auto; display: flex; align-items: center; gap: 8px; padding: 7px; border: 1px solid rgba(255,255,255,.13); border-radius: 17px; background: rgba(255,255,255,.045); box-shadow: 0 15px 38px rgba(0,0,0,.22), 0 0 30px rgba(37,99,235,.08); }.file-label { flex: 0 0 auto; max-width: 115px; overflow: hidden; padding: 9px 11px; border: 1px solid rgba(255,255,255,.1); border-radius: 11px; color: #aeb8c7; background: rgba(0,0,0,.2); cursor: pointer; font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }.message-input { padding: 11px 4px; border: 0; background: transparent; font-size: 13px; }.message-input:focus { box-shadow: none; }.send-button { width: 40px; height: 40px; flex: 0 0 auto; border-radius: 12px; color: #fff; font-size: 17px; background: linear-gradient(135deg, #22c55e, #7c3aed 58%, #2563eb); box-shadow: 0 0 22px rgba(124,58,237,.3); }.composer-note { width: min(780px, 100%); margin: 8px auto 0; display: flex; justify-content: space-between; gap: 12px; color: #64748b; font-size: 10px; }.composer-note strong { color: #86efac; font-weight: 600; }
        @keyframes message-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @keyframes dot-bounce { 0%,60%,100% { transform: translateY(0); opacity: .5; } 30% { transform: translateY(-4px); opacity: 1; } }
        .history-toggle, .drawer-close, .drawer-backdrop { display: none; }
        @media (max-width: 767px) { .chat-shell { display: block; }.chat-sidebar { width: min(280px, 86vw); min-height: 100vh; height: 100%; padding: 20px 15px; position: fixed; inset: 0 auto 0 0; transform: translateX(-105%); transition: transform .3s ease; box-shadow: 20px 0 70px rgba(0,0,0,.5); }.chat-sidebar.is-open { transform: translateX(0); }.chat-sidebar .new-chat-button { width: 100%; position: static; padding: 12px; }.chat-brand { padding: 3px 6px 17px; }.sidebar-label { padding: 9px 7px 0; }.history-list { flex-direction: column; overflow: auto; }.history-button { min-width: 0; }.sidebar-spacer { display: block; }.logout-button, .mode-button { display: block; width: 100%; margin-top: 0; }.drawer-close { display: grid; place-items: center; width: 29px; height: 29px; position: absolute; top: 20px; right: 14px; border: 1px solid rgba(255,255,255,.15); border-radius: 9px; color: #cbd5e1; background: rgba(255,255,255,.06); cursor: pointer; }.drawer-backdrop { display: block; position: fixed; inset: 0; z-index: 1; background: rgba(0,0,0,.58); opacity: 0; pointer-events: none; transition: opacity .3s ease; }.drawer-backdrop.is-visible { opacity: 1; pointer-events: auto; }.chat-main { min-height: 100vh; }.chat-topbar { min-height: 62px; padding: 12px 15px; }.history-toggle { display: inline-flex; align-items: center; gap: 6px; margin-right: 10px; padding: 8px 11px; border: 1px solid rgba(167,139,250,.35); border-radius: 10px; color: #ddd6fe; background: rgba(124,58,237,.13); cursor: pointer; font: inherit; font-size: 11px; font-weight: 800; transition: transform .25s ease, background .25s ease; }.history-toggle:hover { transform: scale(1.04); background: rgba(124,58,237,.25); }.history-toggle:active { transform: scale(.95); }.topbar-meta { display: none; }.repo-bar { padding: 10px 15px; }.message-area { width: calc(100% - 24px); padding: 20px 0; }.bubble { max-width: 88%; }.chat-composer { padding: 10px 12px 13px; }.composer-note { font-size: 9px; }.composer-note span:last-child { display: none; }.diff-grid { grid-template-columns: 1fr; }.diff-pane pre { max-height: 190px; } }
        @media (max-width: 430px) { .chat-sidebar { padding: 11px 11px; }.chat-sidebar .new-chat-button { font-size: 10px; }.brand-mark { width: 31px; height: 31px; }.repo-bar { gap: 6px; }.import-button { padding: 10px 11px; }.file-label { max-width: 80px; }.composer-inner { gap: 4px; }.message-input { width: 50px; }.empty-state h2 { font-size: 23px; } }
      `}</style>

      <div className={historyOpen ? "drawer-backdrop is-visible" : "drawer-backdrop"} onClick={() => setHistoryOpen(false)} />
      <aside className={historyOpen ? "chat-sidebar is-open" : "chat-sidebar"}>
        <button className="drawer-close" onClick={() => setHistoryOpen(false)} aria-label="Close history">×</button>
        <div className="chat-brand"><span className="brand-mark">D</span><span><strong>DevDesk AI</strong><small>Private code intelligence</small></span></div>
        <button className="new-chat-button" onClick={() => { setMsgs([]); setFileText(""); setFileName(""); setRepoFiles([]); setPreviewFile(null); }}>＋ New chat</button>
        <div className="sidebar-label">RECENT WORKSPACE</div>
        <div className="history-list">{history.map((h: any, i: number) => <div className="history-entry" key={h.id || i}><button className="history-button" onClick={() => { setMsgs(h.msgs); setHistoryOpen(false); }}>{h.title}</button><button className="delete-history" onClick={() => deleteHistory(h.id, i)} aria-label={"Delete " + h.title}>×</button></div>)}{history.length === 0 && <div className="empty-history">No history yet</div>}</div>
        <button className="clear-history" onClick={clearAllHistory}>⌫ Clear all history</button>
        <div className="sidebar-spacer" />
        <button className="logout-button" onClick={() => { localStorage.clear(); window.location.href = "/login"; }}>↗ Log out</button>
        <button className="mode-button" onClick={() => setDark(!dark)}>{dark ? "☼  Light mode" : "◐  Dark mode"}</button>
      </aside>

      <section className="chat-main">
        <header className="chat-topbar"><div className="topbar-title"><b>Developer workspace</b><span><i className="status-dot" /> Online · Repo import ready</span></div><div><span className="export-wrap" title={msgs.length === 0 && repoFiles.length === 0 ? "Chat a message first to Export" : "Download conversation as Markdown"}><button className="export-button" onClick={exportConversation} disabled={msgs.length === 0 && repoFiles.length === 0} aria-label="Export conversation">⇩ Export</button></span><button className="history-toggle" onClick={() => setHistoryOpen(true)}>☰ History</button><span className="topbar-meta"><span className="security-pill">⌁ Server-side AI</span><span>V2.0</span></span></div></header>
        <div className="repo-bar"><input className="repo-input" value={repo} onChange={(e) => setRepo(e.target.value)} placeholder="Paste owner/repository to import…" /><button className="import-button" onClick={loadRepo}>Import repo ↗</button></div>
        {repoFiles.length > 0 && <div className="repo-files"><RepoTree nodes={repoTree} expanded={expandedFolders} toggle={(path: string) => setExpandedFolders((current) => ({ ...current, [path]: !current[path] }))} onFile={loadFile} /></div>}
        {previewFile && <div className="file-preview"><div className="preview-heading"><span>▤ {previewFile.name}</span><span className="preview-path">{previewFile.path}</span></div><pre className="preview-code">{previewFile.text}</pre><button className="ask-file-button" onClick={askAboutFile}>Ask about this file ↗</button></div>}
        <div className="message-area">
          {msgs.length === 0 && <div className="empty-state"><div className="empty-orb">✦</div><h2>Ask your code.</h2><p>Import a repository or attach a file, then ask DevDesk to explain, debug, or improve your next build.</p></div>}
          {msgs.map((m, i) => { const diff = m.role === "assistant" ? extractCodeDiff(String(m.content)) : null; const markdown = diff ? diff.text : m.content; return <div className={m.role === "user" ? "message-row user" : "message-row"} key={i}><div className={m.role === "user" ? "bubble user-bubble" : "bubble ai-bubble"}><span className="message-role">{m.role === "user" ? "YOU" : "DEV DESK AI"}</span>{m.role === "assistant" ? <><div className="markdown-body">{diff && <DiffViewer diff={diff} />}<ReactMarkdown rehypePlugins={[rehypeHighlight]} components={{ code: CodeBlock }}>{markdown}</ReactMarkdown></div></> : <div>{m.content}</div>}{m.evidence && <div className="evidence-box"><b>Evidence</b><br />{m.evidence}</div>}</div></div>; })}
          {loading && <div className="typing"><span className="typing-dots"><i /><i /><i /></span> DevDesk is thinking…</div>}
        </div>
        <footer className="chat-composer"><div className="composer-inner"><label className="file-label" htmlFor="fileInput">⌕ {fileName || "Attach file"}</label><input type="file" onChange={upload} style={{ display: "none" }} id="fileInput" /><input className="message-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your code…" onKeyDown={(e) => e.key === "Enter" && send()} /><button className="send-button" onClick={send} aria-label="Send message">↗</button></div><div className="composer-note"><span><strong>●</strong> Context stays with your request</span><span>Enter to send · Shift + Enter for a new line</span></div></footer>
      </section>
    </main>
  );
}
