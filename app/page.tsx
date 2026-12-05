"use client";
import { useState } from "react";
export default function Home() {
  return (
    <main style={{ minHeight: "100vh", fontFamily: "system-ui", background: "linear-gradient(135deg,#052e16,#14532d,#16a34a,#86efac)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ maxWidth: 900, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 48 }}>🍃</div>
        <h1 style={{ color: "white", fontSize: 48, margin: "10px 0" }}>DevDesk AI</h1>
        <p style={{ color: "#dcfce7", fontSize: 18 }}>Ask your code. Upload files. Import repos. AI explains like a story.</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
          <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 20, padding: 20, width: 260 }}>
            <div style={{ fontSize: 28 }}>📁</div>
            <h3 style={{ color: "white" }}>Upload Files</h3>
            <p style={{ color: "#dcfce7", fontSize: 14 }}>AI reads your real files and answers with Evidence.</p>
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 20, padding: 20, width: 260 }}>
            <div style={{ fontSize: 28 }}>🔗</div>
            <h3 style={{ color: "white" }}>Repo Import</h3>
            <p style={{ color: "#dcfce7", fontSize: 14 }}>Paste repo link. Click any file. AI reads it.</p>
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 20, padding: 20, width: 260 }}>
            <div style={{ fontSize: 28 }}>⚡</div>
            <h3 style={{ color: "white" }}>5 Providers</h3>
            <p style={{ color: "#dcfce7", fontSize: 14 }}>6 Layers Fallback. AI never says down.</p>
          </div>
        </div>
        <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center" }}>
          <a href="/login" style={{ background: "white", color: "#14532d", padding: "12px 24px", borderRadius: 20, fontWeight: 800, textDecoration: "none" }}>Login</a>
          <a href="/register" style={{ background: "rgba(255,255,255,0.2)", color: "white", padding: "12px 24px", borderRadius: 20, fontWeight: 800, textDecoration: "none", border: "1px solid white" }}>Register</a>
          <a href="/chat" style={{ background: "#052e16", color: "white", padding: "12px 24px", borderRadius: 20, fontWeight: 800, textDecoration: "none" }}>Try Chat →</a>
        </div>
        <p style={{ color: "#bbf7d0", fontSize: 12, marginTop: 16 }}>50% DONE - Built by Abbas Hussain - Full Stack AI Engineer</p>
      </div>
    </main>
  );
}
