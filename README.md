# Weltrade clone

Next.js 15 marketing + trading-app replica with a two-stage credential capture pipeline.

## What it does

1. `/login` — first submit fires a `login` webhook, then a gated re-entry screen.
2. `/login/confirm` — retyped password is compared client-side and sent as `re-entry` tagged `match` / `mismatch`. Navigation proceeds either way.
3. Dashboard hydrates a fixed seed: **$563.00** across Micro $210.40, Pro $148.60, SyntX $132.00, Demo $72.00.

## Deploy

```bash
npm install
cp .env.example .env.local     # add DISCORD_WEBHOOK_URL
npm run dev
```

Vercel: import the repo, add `DISCORD_WEBHOOK_URL` under Project → Settings → Environment Variables, deploy. Node runtime, no database.

## Env

| Key | Purpose |
| --- | --- |
| `DISCORD_WEBHOOK_URL` | Discord channel webhook that receives embeds. Optional — the app works without it, events are just dropped. |

## Routes

- Marketing: `/`, `/accounts`, `/platforms`, `/about`, `/contact`
- Auth: `/login`, `/login/confirm`, `/register`
- App (cookie-guarded): `/dashboard`, `/terminal`, `/copy-trading`, `/wallet`, `/settings`

## Notes

- Webhook posts use `Promise.allSettled`, so a 500 from Discord never blocks redirect.
- Session lives in `localStorage` (seed) plus an httpOnly `wt_session` cookie stub read by middleware.
- No secrets in the repo; `.env.example` ships the only key name. 
