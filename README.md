# DevDesk V2 — AI Developer Assistant

<p align="center">
  <a href="https://devdesk-v2-jvxs.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-Open%20DevDesk-22c55e?style=for-the-badge" alt="Live Demo" /></a>
</p>

<p align="center">
  <strong>Build with context. Ship with clarity.</strong><br />
  A full-stack AI developer workspace for repository context, code questions, file analysis, and evidence-backed answers.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.5.9-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=flat-square&logo=postgresql&logoColor=111827" alt="Neon PostgreSQL" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/Tailwind-UI-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind" />
</p>

## Live Demo

**Production app:** [devdesk-v2-jvxs.vercel.app](https://devdesk-v2-jvxs.vercel.app)

> DevDesk V2 is a portfolio and learning project by Abbas Hussain. AI provider availability depends on the configured environment variables and provider limits.

## What is DevDesk V2?

DevDesk V2 is an AI-powered developer workspace designed to help developers understand and work with real project context. Users can create an account, import repository files, upload source material, ask questions, and receive answers grounded in the available code context.

The project focuses on a practical full-stack AI engineering workflow: authentication, persistent chat history, multi-provider AI routing, file context, repository context, and RAG-style evidence in one focused interface.

## Features

- 🔐 **Authentication** — Login and register with Better Auth and Neon PostgreSQL.
- 💬 **AI Developer Chat** — Ask engineering questions from a focused workspace.
- 🧠 **Multi-provider routing** — Groq, OpenRouter, OrcaRouter, and Cloudflare provider support.
- 📁 **File upload context** — Upload a file and ask the AI to explain or analyze it.
- 🐙 **Repository import** — Load repository files through the existing GitHub integration route.
- 🕘 **Persistent history** — Save and load chat history through Neon and local storage.
- 🔎 **RAG evidence** — Answers can include evidence with file names and relevant lines.
- 🌙 **Responsive interface** — Premium Black Carbon + Aura Glow UI across desktop and mobile.
- 📱 **Mobile history drawer** — Keep the chat full-screen on mobile while opening history when needed.
- 🛡️ **Review-first workflow** — Use AI for guidance while keeping the developer in control.

## Screenshots

> Screenshot placeholders are intentionally kept ready for future project captures.

| Landing page | AI workspace |
| --- | --- |
| `screenshots/landing.png` | `screenshots/chat.png` |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 App Router |
| Language | TypeScript |
| UI | React 19, Tailwind-compatible styling, CSS transitions |
| Authentication | Better Auth |
| Database | Neon PostgreSQL |
| ORM / Data | Drizzle ORM |
| AI providers | Groq, OpenRouter, OrcaRouter, Cloudflare |
| AI architecture | Server-side routing and RAG-style evidence |
| Deployment | Vercel |
| Repository integration | GitHub API route |

## Project Structure

```text
app/
  page.tsx              # Landing page
  about/page.tsx        # Builder profile and project overview
  chat/page.tsx         # Authenticated AI workspace
  login/page.tsx        # Login UI
  register/page.tsx     # Registration UI
  api/
    auth/route.ts       # Authentication endpoint
    chat/route.ts       # AI chat endpoint
    github/route.ts     # Repository integration
    history/route.ts    # Chat history endpoint
    upload/route.ts     # File upload endpoint
lib/
  auth.ts               # Auth configuration
  auth-client.ts        # Client auth helpers
  db.ts                 # Neon / Drizzle database access
  rag.ts                # Retrieval and evidence logic
```

## How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/AbbasFullstack/devdesk-v2.git
cd devdesk-v2
```

### 2. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 3. Add environment variables

Create a `.env.local` file using the variables listed below. Do not commit secrets.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Create a production build

```bash
npm run build
npm run start
```

## Environment Variables

| Variable | Purpose | Required |
| --- | --- | :---: |
| `DATABASE_URL` | Neon PostgreSQL connection string | Yes |
| `BETTER_AUTH_SECRET` | Better Auth session secret | Yes |
| `GROQ_API_KEY` | Groq provider key | Optional |
| `OPENROUTER_API_KEY` | OpenRouter provider key | Optional |
| `ORCAROUTER_API_KEY` | OrcaRouter provider key | Optional |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account identifier | Optional |
| `CLOUDFLARE_API_KEY` | Cloudflare provider key | Optional |
| `FAST_ROUTER_API_KEY` | Additional fast-router provider key | Optional |

At least one supported AI provider should be configured for chat responses. Keep provider keys server-side and never expose them in client code.

## What I Learned

- Designing a full-stack AI product around real repository context rather than generic chat.
- Building authentication and persistent history with Better Auth, Neon PostgreSQL, and Drizzle.
- Structuring server-side provider fallbacks so an AI workflow can stay resilient.
- Using RAG-style evidence to make answers more useful and easier to review.
- Creating mobile-first developer tooling with responsive drawers, glass UI, and CSS-only motion.
- Connecting product design decisions to practical developer workflows and clear user control.
- Shipping and maintaining a Next.js application through Vercel and GitHub.

## Current Scope

DevDesk V2 is actively maintained as a portfolio and engineering project. The core application flow includes authentication, chat, history, file uploads, repository context, AI routing, and evidence-aware responses. Provider limits, environment configuration, and deployment settings may vary between environments.

## Author

**Abbas Hussain** — Full Stack AI Engineer from Pakistan

- GitHub: [@AbbasFullstack](https://github.com/AbbasFullstack)
- DevDesk V2: [Open the live demo](https://devdesk-v2-jvxs.vercel.app)
- Portfolio focus: AI agents, full-stack web applications, RAG workflows, Web3, and developer tools.

## License

This project is maintained for learning, portfolio, and showcase purposes.
