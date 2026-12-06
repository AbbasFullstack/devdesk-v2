"use client";

const featureCards = [
  { number: "01", icon: "↗", title: "Import real code", text: "Upload project files or connect a repository and give DevDesk the context it needs." },
  { number: "02", icon: "⌘", title: "Ask with context", text: "Move from vague snippets to focused answers grounded in your actual codebase." },
  { number: "03", icon: "✦", title: "Stay resilient", text: "Multi-provider recovery keeps your engineering workflow moving when models get busy." },
];

export default function Home() {
  return (
    <main className="landing-shell">
      <style jsx global>{`
        :root { color-scheme: dark; }
        * { box-sizing: border-box; }
        body { margin: 0; background: #0a0a0a; }
        a { color: inherit; }
        .landing-shell { min-height: 100vh; overflow: hidden; color: #f8fafc; background: #0a0a0a; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; position: relative; }
        .landing-shell::before { content: ""; position: fixed; inset: 0; pointer-events: none; opacity: .28; background-image: linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.02) 1px, transparent 1px); background-size: 42px 42px; mask-image: linear-gradient(to bottom, black, transparent 85%); }
        .landing-shell::after { content: ""; position: absolute; width: 760px; height: 520px; top: -180px; right: -180px; pointer-events: none; background: radial-gradient(circle, rgba(91, 33, 182, .25), transparent 68%); filter: blur(20px); }
        .landing-nav { width: min(1180px, calc(100% - 40px)); margin: 0 auto; padding: 26px 0; display: flex; align-items: center; justify-content: space-between; gap: 18px; position: relative; z-index: 2; }
        .brand { display: inline-flex; align-items: center; gap: 11px; text-decoration: none; }
        .brand-mark { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 13px; color: #fff; font-size: 18px; font-weight: 900; background: linear-gradient(135deg, #22c55e, #7c3aed 56%, #2563eb); box-shadow: 0 0 30px rgba(124, 58, 237, .45); }
        .brand-copy { display: grid; gap: 2px; }
        .brand-copy strong { letter-spacing: -.03em; font-size: 15px; }
        .brand-copy span { color: #7f8b9d; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; }
        .nav-links { display: flex; align-items: center; gap: 25px; color: #9aa5b5; font-size: 13px; }
        .nav-links a { text-decoration: none; transition: color .3s ease; }
        .nav-links a:hover { color: #fff; }
        .nav-actions { display: flex; gap: 9px; align-items: center; }
        .button { display: inline-flex; align-items: center; justify-content: center; min-height: 42px; padding: 0 17px; border: 1px solid rgba(255,255,255,.13); border-radius: 12px; text-decoration: none; font-size: 12px; font-weight: 800; transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease; }
        .button:hover { transform: scale(1.05); border-color: rgba(167,139,250,.65); box-shadow: 0 0 28px rgba(99,102,241,.28); }
        .button:active { transform: scale(.95); }
        .button-ghost { color: #c8d0dc; background: rgba(255,255,255,.04); }
        .button-gradient { color: #fff; border-color: transparent; background: linear-gradient(110deg, #22c55e, #7c3aed 58%, #2563eb); box-shadow: 0 10px 30px rgba(79,70,229,.25); }
        .hero { width: min(1180px, calc(100% - 40px)); min-height: 650px; margin: 0 auto; padding: 70px 0 110px; display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); align-items: center; gap: 54px; position: relative; z-index: 1; }
        .hero-copy { animation: fade-up .7s ease both; }
        .eyebrow { display: inline-flex; align-items: center; gap: 8px; color: #a78bfa; font-size: 10px; letter-spacing: .2em; font-weight: 900; text-transform: uppercase; }
        .eyebrow i { width: 7px; height: 7px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 15px #4ade80; }
        h1 { max-width: 690px; margin: 20px 0 18px; letter-spacing: -.065em; font-size: clamp(46px, 6.3vw, 82px); line-height: .98; }
        h1 span { background: linear-gradient(105deg, #fff 18%, #86efac 46%, #a78bfa 75%, #60a5fa); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .hero-copy > p { max-width: 555px; margin: 0; color: #9aa5b5; font-size: 16px; line-height: 1.75; }
        .hero-actions { display: flex; gap: 11px; flex-wrap: wrap; margin-top: 29px; }
        .trust-row { display: flex; gap: 18px; flex-wrap: wrap; margin-top: 25px; color: #667386; font-size: 11px; }
        .trust-row span { display: inline-flex; align-items: center; gap: 7px; }
        .trust-row b { color: #4ade80; font-size: 15px; }
        .hero-stage { min-height: 470px; position: relative; display: grid; place-items: center; animation: fade-in .9s .12s ease both; }
        .aura { position: absolute; width: 80%; aspect-ratio: 1; border-radius: 50%; background: conic-gradient(from 90deg, rgba(34,197,94,.5), rgba(124,58,237,.55), rgba(37,99,235,.45), rgba(34,197,94,.5)); filter: blur(70px); opacity: .48; animation: aura-drift 8s ease-in-out infinite alternate; }
        .orbit { position: absolute; width: 82%; height: 62%; border: 1px solid rgba(167,139,250,.18); border-radius: 50%; transform: rotate(-22deg); }
        .orbit.two { width: 67%; height: 78%; transform: rotate(48deg); border-color: rgba(74,222,128,.16); }
        .glass-dashboard { width: min(500px, 92%); min-height: 320px; padding: 20px; position: relative; border: 1px solid rgba(255,255,255,.16); border-radius: 24px; background: linear-gradient(145deg, rgba(24,24,32,.86), rgba(12,14,20,.72)); box-shadow: 0 35px 90px rgba(0,0,0,.65), inset 0 1px rgba(255,255,255,.09), 0 0 65px rgba(99,102,241,.18); backdrop-filter: blur(24px); transform: rotate(4deg); transition: transform .45s ease, box-shadow .45s ease; z-index: 2; }
        .glass-dashboard:hover { transform: rotate(1deg) translateY(-9px); box-shadow: 0 42px 100px rgba(0,0,0,.7), 0 0 85px rgba(34,197,94,.2); }
        .window-bar { display: flex; align-items: center; gap: 6px; padding-bottom: 17px; border-bottom: 1px solid rgba(255,255,255,.08); }
        .window-bar i { width: 7px; height: 7px; border-radius: 50%; background: #ef4444; }.window-bar i:nth-child(2) { background: #f59e0b; }.window-bar i:nth-child(3) { background: #4ade80; }
        .window-label { margin-left: auto; color: #6f7b8d; font-size: 10px; }
        .dash-content { display: grid; grid-template-columns: 112px 1fr; gap: 17px; padding-top: 18px; }
        .dash-sidebar { display: grid; align-content: start; gap: 8px; }.dash-sidebar span { height: 27px; padding: 7px 8px; border-radius: 7px; color: #768196; font-size: 9px; background: rgba(255,255,255,.04); }.dash-sidebar span.active { color: #fff; background: linear-gradient(90deg, rgba(34,197,94,.25), rgba(124,58,237,.25)); }
        .dash-main { display: grid; gap: 12px; }.dash-title { width: 55%; height: 13px; border-radius: 6px; background: #e2e8f0; opacity: .86; }.dash-subtitle { width: 74%; height: 8px; border-radius: 4px; background: #475569; }.dash-code { padding: 15px; min-height: 115px; border-radius: 12px; border: 1px solid rgba(96,165,250,.19); background: rgba(2,6,23,.72); }.dash-code p { margin: 7px 0; color: #94a3b8; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 9px; }.dash-code b { color: #86efac; }.dash-code em { color: #c4b5fd; font-style: normal; }.dash-footer { display: flex; justify-content: space-between; color: #64748b; font-size: 9px; }.dash-footer strong { color: #4ade80; font-weight: 700; }
        .float-card { position: absolute; z-index: 3; padding: 13px 15px; display: flex; align-items: center; gap: 10px; border: 1px solid rgba(255,255,255,.15); border-radius: 14px; background: rgba(15,23,42,.76); box-shadow: 0 20px 42px rgba(0,0,0,.45), 0 0 30px rgba(124,58,237,.16); backdrop-filter: blur(18px); font-size: 11px; animation: float 5s ease-in-out infinite; }.float-card b { display: block; color: #fff; }.float-card small { display: block; color: #8490a3; margin-top: 3px; }.float-icon { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 9px; color: #fff; background: linear-gradient(135deg, #22c55e, #7c3aed); }.float-one { top: 12%; left: 0; }.float-two { right: 0; bottom: 12%; animation-delay: -2s; }.section { width: min(1180px, calc(100% - 40px)); margin: 0 auto; padding: 0 0 90px; position: relative; z-index: 1; }.section-heading { display: flex; justify-content: space-between; align-items: end; gap: 20px; margin-bottom: 22px; }.section-heading h2 { max-width: 500px; margin: 10px 0 0; font-size: clamp(25px, 3vw, 39px); letter-spacing: -.045em; }.section-heading p { max-width: 310px; margin: 0; color: #778397; font-size: 12px; line-height: 1.6; }.feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 13px; }.feature-card { padding: 22px; min-height: 190px; border: 1px solid rgba(255,255,255,.1); border-radius: 18px; background: linear-gradient(145deg, rgba(255,255,255,.075), rgba(255,255,255,.025)); box-shadow: inset 0 1px rgba(255,255,255,.06); transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease; }.feature-card:hover { transform: translateY(-8px); border-color: rgba(134,239,172,.35); box-shadow: 0 22px 48px rgba(0,0,0,.35), 0 0 35px rgba(124,58,237,.13); }.feature-number { color: #64748b; font-size: 10px; }.feature-icon { margin-top: 26px; color: #86efac; font-size: 22px; }.feature-card h3 { margin: 10px 0 7px; font-size: 16px; }.feature-card p { margin: 0; color: #8490a3; font-size: 12px; line-height: 1.6; }.landing-footer { width: min(1180px, calc(100% - 40px)); margin: 0 auto; padding: 25px 0 32px; display: flex; justify-content: space-between; gap: 15px; border-top: 1px solid rgba(255,255,255,.1); color: #687588; font-size: 11px; position: relative; z-index: 1; }
        @keyframes fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } } @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } } @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } } @keyframes aura-drift { from { transform: translate(-3%, 2%) scale(.92); } to { transform: translate(4%, -4%) scale(1.08); } }
        @media (max-width: 760px) { .landing-nav { width: min(100% - 28px, 560px); padding: 18px 0; flex-wrap: wrap; }.nav-links { order: 3; width: 100%; justify-content: center; gap: 18px; }.nav-actions { margin-left: auto; }.hero { width: min(100% - 28px, 560px); grid-template-columns: 1fr; gap: 25px; padding: 45px 0 75px; min-height: auto; }.hero-copy { text-align: center; }.hero-copy > p { margin: 0 auto; font-size: 14px; }.eyebrow { justify-content: center; }.hero-actions, .trust-row { justify-content: center; }.hero-stage { min-height: 370px; }.glass-dashboard { transform: rotate(2deg); padding: 14px; }.float-one { left: -4px; top: 7%; }.float-two { right: -4px; bottom: 5%; }.section, .landing-footer { width: min(100% - 28px, 560px); }.section-heading { display: block; }.section-heading p { margin-top: 12px; }.feature-grid { grid-template-columns: 1fr; }.feature-card { min-height: 145px; }.landing-footer { flex-direction: column; } }
        @media (max-width: 420px) { .brand-copy span { display: none; }.nav-links { font-size: 11px; }.nav-actions .button-ghost { display: none; }.button { min-height: 40px; padding: 0 13px; }.hero-stage { min-height: 330px; }.dash-content { grid-template-columns: 84px 1fr; gap: 10px; }.float-card { padding: 10px; font-size: 10px; }.float-card small { font-size: 9px; }.float-one { left: -8px; }.float-two { right: -8px; } }
      `}</style>
      <nav className="landing-nav">
        <a className="brand" href="/">
          <span className="brand-mark">D</span>
          <span className="brand-copy"><strong>DevDesk AI</strong><span>Code intelligence</span></span>
        </a>
        <div className="nav-links"><a href="#workflow">Workflow</a><a href="#security">Security</a><a href="/chat">Workspace</a></div>
        <div className="nav-actions"><a className="button button-ghost" href="/about">About</a><a className="button button-ghost" href="/login">Login</a><a className="button button-gradient" href="/register">Get started ↗</a></div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> Source-backed developer AI</span>
          <h1>Build with <span>context.</span><br />Ship with clarity.</h1>
          <p>DevDesk AI turns your repositories and project files into a focused engineering workspace for debugging, architecture questions, and smarter next steps.</p>
          <div className="hero-actions"><a className="button button-gradient" href="/chat">Open workspace ↗</a><a className="button button-ghost" href="#workflow">See the workflow ↓</a></div>
          <div className="trust-row"><span><b>✓</b> Server-side AI routing</span><span><b>✓</b> Real code context</span><span><b>✓</b> Review before write-back</span></div>
        </div>
        <div className="hero-stage" aria-label="DevDesk AI workspace preview">
          <div className="aura" /><div className="orbit" /><div className="orbit two" />
          <div className="float-card float-one"><span className="float-icon">⌘</span><span><b>Source context ready</b><small>48 files mapped safely</small></span></div>
          <div className="float-card float-two"><span className="float-icon">✦</span><span><b>Evidence linked</b><small>Answer grounded in code</small></span></div>
          <div className="glass-dashboard"><div className="window-bar"><i /><i /><i /><span className="window-label">devdesk / workspace</span></div><div className="dash-content"><div className="dash-sidebar"><span className="active">Workspace</span><span>Projects</span><span>Analyses</span><span>Connectors</span></div><div className="dash-main"><div className="dash-title" /><div className="dash-subtitle" /><div className="dash-code"><p><b>import</b> {'{'} context {'}'} <b>from</b> <em>&quot;your-codebase&quot;</em></p><p><em>analysis</em>.<b>answer</b>({'{'} evidence: true {'}'});</p><p><b>✓</b> 3 relevant paths found</p></div><div className="dash-footer"><span>AI workspace</span><strong>● online</strong></div></div></div></div>
        </div>
      </section>

      <section className="section" id="workflow"><div className="section-heading"><div><span className="eyebrow">A better developer loop</span><h2>From code import to an answer you can trust.</h2></div><p>Focused tools for developers who want useful context, not another empty chat screen.</p></div><div className="feature-grid">{featureCards.map((card) => <article className="feature-card" key={card.number}><span className="feature-number">{card.number}</span><div className="feature-icon">{card.icon}</div><h3>{card.title}</h3><p>{card.text}</p></article>)}</div></section>
      <section className="section" id="security"><div className="section-heading"><div><span className="eyebrow">Designed for real projects</span><h2>Your code stays the source of truth.</h2></div><p>Private workflows, bounded imports, and a clear review step before repository changes.</p></div><div className="feature-grid"><article className="feature-card"><span className="feature-number">SAFE INPUT</span><div className="feature-icon">↳</div><h3>Bounded source import</h3><p>Bring in only the files and context your analysis needs.</p></article><article className="feature-card"><span className="feature-number">CLEAR OUTPUT</span><div className="feature-icon">◎</div><h3>Evidence-first answers</h3><p>Keep engineering decisions connected to the code that informed them.</p></article><article className="feature-card"><span className="feature-number">HUMAN CONTROL</span><div className="feature-icon">◌</div><h3>Review before write-back</h3><p>Stay in control of every proposed repository change.</p></article></div></section>
      <footer className="landing-footer"><a className="brand" href="/"><span className="brand-mark">D</span><span className="brand-copy"><strong>DevDesk AI</strong><span>Built by Abbas Hussain</span></span></a><span>Build with evidence, not guesses.</span></footer>
    </main>
  );
}
