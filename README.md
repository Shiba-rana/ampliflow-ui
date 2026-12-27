# Ampliflow — SaaS Landing Page

Production-ready React, TypeScript, Vite, Tailwind CSS, and Framer Motion landing page redesign for **Ampliflow** (`https://ampliflow.in`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

This repository is pre-configured for zero-config Vercel deployment via [`vercel.json`](./vercel.json):

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Routing & Headers:** SPA fallback rewrite, security headers, and immutable asset caching

### Option 1: Deploy via Vercel CLI
```bash
npx vercel --prod
```

### Option 2: Deploy via Git Integration
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Click **Deploy** — Vercel detects `vercel.json` and Vite automatically.
