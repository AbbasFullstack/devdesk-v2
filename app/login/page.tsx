"use client";
import { useState } from "react";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  async function doLogin() {
    const res = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "login", email, password: pass }) });
    const data = await res.json();
    if (data.ok || data.success || data.token) {
      localStorage.setItem("devdesk-token", data.token || "logged-in");
      localStorage.setItem("devdesk-user", JSON.stringify({ email }));
      window.location.href = "/chat";
    } else {
      setMsg(data.error || data.message || "Login failed - Try again");
    }
  }
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(135deg,#052e16,#14532d,#16a34a)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "system-ui" }}>
      <div style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 20, padding: 28, width: 360, color: "white" }}>
        <div style={{ fontSize: 32, textAlign: "center" }}>🍃</div>
        <h2 style={{ textAlign: "center" }}>Welcome Back</h2>
        <p style={{ textAlign: "center", fontSize: 13, color: "#dcfce7" }}>Login to DevDesk AI</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.4)", background: "white", color: "black", marginTop: 12 }} />
        <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder="Password" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.4)", background: "white", color: "black", marginTop: 10 }} />
        <button onClick={doLogin} style={{ width: "100%", padding: 12, borderRadius: 12, background: "white", color: "#14532d", fontWeight: 800, border: "none", marginTop: 14 }}>Login</button>
        {msg && <p style={{ fontSize: 13, textAlign: "center", marginTop: 10 }}>{msg}</p>}
        <p style={{ fontSize: 13, textAlign: "center", marginTop: 12 }}>No account? <a href="/register" style={{ color: "white", fontWeight: 700 }}>Register</a></p>
      </div>
    </main>
  );
}
