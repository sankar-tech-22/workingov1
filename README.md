# Workingo

Production-ready React/Vite/Tailwind single-page job marketplace landing page based on the Workingo implementation specification.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Docker

```bash
docker compose up --build
```

Open http://localhost:8080

## Vercel

Import the repository into Vercel. Build command: `npm run build`. Output: `dist`.

Configure `.env` values from `.env.example`. Never expose private AI keys in `VITE_*` variables.

## AI Chatbot

Includes a provider-independent mock Workingo AI assistant. Production AI should use a secure backend endpoint such as `/api/chat`.
