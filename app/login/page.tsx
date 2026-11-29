"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  async function handleSignUp() {
    const { error } = await authClient.signUp.email({ email, password, name });
    setMsg(error ? "SignUp Error: " + error.message : "Account Ban Gaya! Ab Login Karo!");
  }

  async function handleSignIn() {
    const { error } = await authClient.signIn.email({ email, password });
    setMsg(error ? "Login Error: " + error.message : "Login Ho Gaya! Welcome!");
  }

  return (
    <main style={{ padding: 40, fontFamily: "system-ui", maxWidth: 400 }}>
      <h1>DevDesk V2 - Login</h1>
      <input placeholder="Naam" value={name} onChange={(e) => setName(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ display: "block", width: "100%", padding: 10, marginBottom: 10 }} />
      <button onClick={handleSignUp} style={{ padding: 10, marginRight: 10 }}>Sign Up</button>
      <button onClick={handleSignIn} style={{ padding: 10 }}>Login</button>
      <p>{msg}</p>
    </main>
  );
}
