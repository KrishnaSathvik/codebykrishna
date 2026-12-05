# Code by Krishna

Public site for [codebykrishna.com](https://www.codebykrishna.com): prompt packs, AI coding skills, videos, and writing.

Prompt packs are copy-paste prompts. Skills are drop-in instructions for Claude Code, Cursor, and Codex. Videos and articles come from the public YouTube, Medium, and DEV feeds. Nothing here needs an API key.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `npm run build` checks the production build.

## What’s on the site

- **Home** shows the newest prompt pack, featured skills, latest videos, and latest writing.
- **Skills** are one job each. Download a single skill or the full set, then unzip it into Claude Code, Cursor, or Codex.
- **Prompt packs** live at `/prompts`. The current pack is [AI Wrapped 2026](https://www.codebykrishna.com/prompts/ai-wrapped-2026).
- **Videos and writing** refresh every 3 hours from the public feeds in `lib/feeds.ts`. Handles live in `lib/site.ts`.

## Deploy

Import this repo in Vercel. No environment variables. Add `codebykrishna.com` and `www` under project domains.

## Add a prompt pack

1. Put logos in `public/logos/`.
2. Copy a pack in `content/packs.ts`. Give it a new slug, title, prompts, and a newer `published` date.
3. Push. It shows up at `/prompts/<slug>`, on `/prompts`, and the newest pack is featured on the home page.
