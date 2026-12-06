# DevDesk V2 - AI Developer Assistant

Live: https://devdesk-v2-jvxs.vercel.app

## Features
- Login / Register - Neon Postgres
- Chat with AI - Groq + OpenRouter + OrcaRouter + Cloudflare
- File Upload - AI reads your file and answers from it
- History Save - Neon - Login anywhere, History stays
- RAG - Evidence with File Name + Lines

## Run Locally
npm install --legacy-peer-deps
npm run dev

## Env Vars
DATABASE_URL, BETTER_AUTH_SECRET, GROQ_API_KEY, OPENROUTER_API_KEY, ORCAROUTER_API_KEY, CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_KEY, FAST_ROUTER_API_KEY
