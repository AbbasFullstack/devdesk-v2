export default function Home() {
  return (
    <main className="page">
      <style>{`
        * { box-sizing: border-box; }
        .page { background: #05070A; min-height: 100vh; color: white; font-family: system-ui; margin: 0; }
        .nav { display: flex; justify-content: space-between; align-items: center; padding: 16px 20px; max-width: 1100px; margin: 0 auto; flex-wrap: wrap; gap: 12px; }
        .logo { font-size: 22px; font-weight: 800; white-space: nowrap; }
        .logo span { color: #22D3EE; }
        .nav-links { display: flex; gap: 20px; font-size: 14px; align-items: center; flex-wrap: wrap; }
        .nav-links a { color: white; text-decoration: none; }
        .btn-outline { border: 1px solid #333; padding: 8px 16px; border-radius: 20px; }
        .btn-white { background: white; color: black; padding: 8px 16px; border-radius: 20px; text-decoration: none; font-weight: 700; white-space: nowrap; }
        .hero { max-width: 1100px; margin: 0 auto; padding: 40px 20px; display: flex; gap: 32px; flex-wrap: wrap; align-items: flex-start; }
        .hero-left { flex: 1; min-width: 300px; }
        .badge { background: #0E2A2E; color: #22D3EE; padding: 6px 12px; border-radius: 20px; font-size: 12px; display: inline-block; }
        .hero-title { font-size: 54px; line-height: 1.05; margin-top: 20px; margin-bottom: 16px; }
        .gradient { background: linear-gradient(90deg,#22D3EE,#A78BFA,#F472B6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-desc { color: #9AA4B2; line-height: 1.6; font-size: 17px; }
        .hero-btns { display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap; }
        .btn-cyan { background: #22D3EE; color: black; padding: 14px 22px; border-radius: 10px; text-decoration: none; font-weight: 800; }
        .btn-ghost { border: 1px solid #333; color: white; padding: 14px 22px; border-radius: 10px; text-decoration: none; }
        .stats { display: flex; gap: 28px; margin-top: 30px; flex-wrap: wrap; }
        .stat b { font-size: 20px; display: block; }
        .stat span { color: #9AA4B2; font-size: 14px; }
        .code-box { flex: 1; min-width: 300px; background: #0D1117; border-radius: 16px; border: 1px solid #1F2937; overflow: hidden; }
        .code-head { padding: 12px 16px; border-bottom: 1px solid #1F2937; font-size: 13px; color: #9AA4B2; }
        .code-body { padding: 20px; font-family: monospace; font-size: 14px; line-height: 1.7; }
        .code-q { color: #A78BFA; }
        .code-a { color: #22D3EE; }
        .evidence { background: #111827; padding: 8px 12px; border-radius: 8px; font-size: 13px; margin-top: 8px; }
        .steps { max-width: 1100px; margin: 0 auto; padding: 0 20px 20px; display: flex; gap: 12px; flex-wrap: wrap; }
        .step { background: #0D1117; padding: 20px; border-radius: 12px; flex: 1; min-width: 200px; }
        .step b { display: block; margin-bottom: 8px; }
        .step p { color: #9AA4B2; font-size: 14px; margin: 0; line-height: 1.5; }
        .features { max-width: 1100px; margin: 0 auto; padding: 20px 20px 40px; }
        .features h2 { font-size: 28px; margin-bottom: 16px; }
        .feat-grid { display: flex; gap: 12px; flex-wrap: wrap; }
        .feat { background: #0D1117; padding: 20px; border-radius: 12px; flex: 1; min-width: 240px; }
        .feat b { display: block; margin-bottom: 8px; }
        .feat p { color: #9AA4B2; font-size: 14px; margin: 0; line-height: 1.5; }
        .cta { max-width: 1100px; margin: 0 auto; padding: 0 20px 60px; }
        .cta-box { background: linear-gradient(90deg,#0E2A2E,#1E1B4B); padding: 28px; border-radius: 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
        .cta-box h3 { margin: 0 0 8px; font-size: 22px; }
        .cta-box p { margin: 0; color: #9AA4B2; font-size: 14px; }
        .footer { text-align: center; color: #666; font-size: 13px; padding-bottom: 30px; }
        @media (max-width: 640px) {
          .nav { padding: 12px 16px; }
          .logo { font-size: 18px; }
          .nav-links { display: none; }
          .nav-mobile { display: flex; gap: 8px; }
          .hero { padding: 24px 16px; gap: 20px; }
          .hero-title { font-size: 36px; }
          .hero-desc { font-size: 15px; }
          .btn-cyan, .btn-ghost { width: 100%; text-align: center; }
          .hero-btns { flex-direction: column; }
          .stats { gap: 16px; }
          .code-box { min-width: 100%; }
          .steps { flex-direction: column; }
          .step { min-width: 100%; }
          .feat { min-width: 100%; }
          .cta-box { flex-direction: column; align-items: flex-start; }
        }
        @media (min-width: 641px) {
          .nav-mobile { display: none; }
        }
      `}</style>
      <nav className="nav">
        <div className="logo">◆ DevDesk <span>V2</span></div>
        <div className="nav-links">
          <span>Features</span>
          <span>Workflow</span>
          <span>Docs</span>
          <a href="/login" className="btn-outline">Sign in</a>
          <a href="/chat" className="btn-white">Try Live Demo →</a>
        </div>
        <div className="nav-mobile">
          <a href="/login" className="btn-outline">Sign in</a>
          <a href="/chat" className="btn-white">Try Demo →</a>
        </div>
      </nav>
      <div className="hero">
        <div className="hero-left">
          <span className="badge">● LIVE - 18 AI Providers - Neon DB</span>
          <h1 className="hero-title">
            Ask your code.
            <br />
            <span className="gradient">Get truth, not guesses.</span>
          </h1>
          <p className="hero-desc">
            DevDesk V2 reads your real repo - every file, every line -
            and answers with proof. No fake citations. No invented code.
            If it is not in your files, it will say so.
          </p>
          <div className="hero-btns">
            <a href="/chat" className="btn-cyan">Start Asking →</a>
            <a href="/login" className="btn-ghost">Create Account</a>
          </div>
          <div className="stats">
            <div className="stat"><b>3s</b><span>Avg Answer</span></div>
            <div className="stat"><b>0</b><span>Fake Citations</span></div>
            <div className="stat"><b>18</b><span>AI Providers</span></div>
            <div className="stat"><b>100%</b><span>Real Files</span></div>
          </div>
        </div>
        <div className="code-box">
          <div className="code-head">● ● ● &nbsp; lib/auth.ts - DevDesk V2</div>
          <div className="code-body">
            <div><span className="code-q">You:</span> Where is auth handled?</div>
            <div style={{ marginTop: 12 }}><span className="code-a">AI:</span> In lib/auth.ts → Better Auth + Neon.</div>
            <div className="evidence">📄 Evidence: lib/auth.ts : Line 12 - drizzleAdapter(db)</div>
            <div className="evidence">✅ Verified: File exists - No invention</div>
            <div className="evidence">⚡ Time: 2.8s - Provider: Pollinations (Fallback)</div>
            <div style={{ marginTop: 16, color: "#9AA4B2", fontSize: 13 }}>
              Try it: Ask about your own repo.
            </div>
          </div>
        </div>
      </div>
      <div className="steps">
        <div className="step"><b>01 - Import</b><p>GitHub, ZIP, or file - Real code, not demo.</p></div>
        <div className="step"><b>02 - Ask</b><p>Hard questions - Auth, bugs, safe to remove?</p></div>
        <div className="step"><b>03 - Verify</b><p>Every answer links to file + line.</p></div>
        <div className="step"><b>04 - Ship</b><p>Fix with confidence - Proof ke saath.</p></div>
      </div>
      <div className="features">
        <h2>Why DevDesk V2 is different?</h2>
        <div className="feat-grid">
          <div className="feat"><b>🛡️ No Invention</b><p>If it is not in your CV or code, we will not add it.</p></div>
          <div className="feat"><b>⚡ 18 Providers</b><p>One fails → Next tries. Never down.</p></div>
          <div className="feat"><b>🗄️ Neon DB</b><p>Postgres that auto-resumes. No pause like Supabase.</p></div>
          <div className="feat"><b>🔍 File + Line Proof</b><p>Every answer shows where it came from.</p></div>
        </div>
      </div>
      <div className="cta">
        <div className="cta-box">
          <div>
            <h3>Ready to ask your code?</h3>
            <p>Login karo - Chat kholo - Pehla sawal pucho.</p>
          </div>
          <a href="/chat" className="btn-cyan">Open Chat →</a>
        </div>
      </div>
      <div className="footer">DevDesk V2 - Clean Rebuild - Built by Abbas Hussain - 17% Done</div>
    </main>
  );
}
