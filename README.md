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

## Screenshots

| Landing | Login |
| --- | --- |
| ![DevDesk V2 landing page](public/screenshots/1-landing.png) | ![DevDesk V2 login page](public/screenshots/2-login.png) |
| *Landing page with Black Carbon + Aura Glow design* | *Premium authentication screen* |

| Workspace | Chat with Code Highlighting |
| --- | --- |
| ![DevDesk V2 workspace](public/screenshots/3-workspace.png) | ![DevDesk V2 chat with code highlighting](public/screenshots/4-chat-code.png) |
| *Authenticated developer workspace* | *Markdown AI response with copyable code* |

| Repo Import File Tree |
| --- |
| ![DevDesk V2 repository import file tree](public/screenshots/5-repo-import.png) |
| *Expandable repository file tree with file context* |

## What is DevDesk V2?

DevDesk V2 is an AI-powered developer workspace designed to help developers understand and work with real project context. Users can create an account, import repository files, upload source material, ask questions, and receive answers grounded in the available code context.

The project focuses on a practical full-stack AI engineering workflow: authentication, persistent chat history, multi-provider AI routing, file context, repository context, and RAG-style evidence in one focused interface.

## Architecture

```mermaid
flowchart LR
    U[User] --> N[Next.js App Router]
    N --> A[API Routes]
    A --> AUTH[Better Auth]
    A --> DB[(Neon PostgreSQL)]
    A --> AI[AI Provider Fallbacks]
    AI --> G[Groq]
    AI --> O[OpenRouter]
    AI --> OR[OrcaRouter]
    AI --> C[Cloudflare]
    AI --> F[FastRouter]
    A --> R[RAG Context + Evidence]
    AUTH --> RESP[Response with Evidence]
    DB --> RESP
    AI --> RESP
    R --> RESP
    RESP --> U
```

## Features

- 🔐 **Authentication** — Login and register with Better Auth and Neon PostgreSQL.
- 💬 **AI Developer Chat** — Ask engineering questions from a focused workspace.
- 🧠 **Provider fallback routing** — Groq, OpenRouter, OrcaRouter, Cloudflare, and FastRouter support.
- 📁 **File upload context** — Upload a file and ask the AI to explain or analyze it.
- 🐙 **Repository import** — Load repository files through the existing GitHub integration route.
- 🌳 **Repository file tree** — Expand folders, inspect nested files, and preview source context.
- 🕘 **Persistent history** — Save, load, delete, and clear chat history through Neon and local storage.
- 🔎 **RAG evidence** — Answers can include evidence with file names and relevant lines.
- 📝 **Markdown responses** — Headings, lists, bold text, syntax-highlighted code, and copy controls.
- ⇩ **Conversation export** — Download the current conversation or imported file list as Markdown.
- 🌙 **Responsive interface** — Premium Black Carbon + Aura Glow UI across desktop and mobile.
- 📱 **Mobile history drawer** — Keep the chat full-screen on mobile while opening history when needed.
- 🛡️ **Review-first workflow** — Use AI for guidance while keeping the developer in control.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 App Router |
| Language | TypeScript |
| UI | React 19, Tailwind-compatible styling, CSS transitions |
| Markdown | react-markdown, rehype-highlight |
| Authentication | Better Auth |
| Database | Neon PostgreSQL |
| ORM / Data | Drizzle ORM |
| AI providers | Groq, OpenRouter, OrcaRouter, Cloudflare, FastRouter |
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
public/
  screenshots/          # Real project screenshots used in this README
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

1. **Provider fallback routing:** The server tries Groq first, then OpenRouter, then Cloudflare with an 8-second timeout so a slow or unavailable provider does not block the complete workflow.
2. **Better Auth sessions with Neon:** Authentication sessions and user access stay connected to Neon-backed application data instead of relying on client-only identity state.
3. **Drizzle migrations and schema discipline:** Database changes should be represented in the ORM layer and migrations so the application schema and deployed database can stay aligned.
4. **Server-side key isolation:** Provider API keys stay in server-side environment variables and are used through API routes rather than being exposed to the browser.
5. **File Tree + Export with Blob download:** A flat repository response can become a nested client-side file tree, while browser Blob downloads provide a simple way to export conversations as Markdown without another storage service.

## Current Scope

DevDesk V2 is actively maintained as a portfolio and engineering project. The core application flow includes authentication, chat, history, file uploads, repository context, AI routing, Markdown responses, conversation export, and evidence-aware responses. Provider limits, environment configuration, and deployment settings may vary between environments.

## Author

**Abbas Hussain** — Full Stack AI Engineer from Pakistan

- GitHub: [@AbbasFullstack](https://github.com/AbbasFullstack)
- DevDesk V2: [Open the live demo](https://devdesk-v2-jvxs.vercel.app)
- Portfolio focus: AI agents, full-stack web applications, RAG workflows, Web3, and developer tools.

## License

This project is maintained for learning, portfolio, and showcase purposes.
