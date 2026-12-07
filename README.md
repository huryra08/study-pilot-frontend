# StudyPilot Frontend

Next.js 16 (App Router) + Tailwind 4 + shadcn/ui + TanStack Query/Form + Recharts.

## Run locally

1. Start the backend first (`npm run dev` in study-pilot-backend, port 5000). Backend `.env` must have `FRONTEND_URL=http://localhost:3000`.
2. In this folder:
   ```bash
   npm install
   cp .env.example .env.local   # see the two variables below
   npm run dev
   ```
3. Open http://localhost:3000

Local environment variables (`.env.local`):

```
NEXT_PUBLIC_API_BASE_URL=/api/v1
BACKEND_ORIGIN=http://localhost:5000
```

The browser calls `/api/v1/...` on the frontend, and `next.config.ts` forwards it to `BACKEND_ORIGIN`. Restart `npm run dev` after changing these.

## Pages

Public: landing, login, register, forgot/reset password.
Student: dashboard, subjects, notes (upload), flashcards (+study), quizzes, AI chat, revision planner, search, profile.
Admin (ADMIN/SUPER_ADMIN): overview, users, notes, AI usage/cost, activity.

## Deployment (Vercel)

Deployed on Vercel from this GitHub repo, branch `main`. Every push to `main` redeploys automatically.

- Live frontend: https://study-pilot-frontend-alpha.vercel.app
- Live backend: https://study-pilot-backend.vercel.app (health check: `/health`)

### Why there is a proxy (important)

The frontend and backend are on two different Vercel addresses. If the browser called the backend directly, the login cookies would be third-party cookies and the browser would block them. Login would succeed, but the next request would have no cookie and you would be sent back to the login page. The rewrite in `next.config.ts` avoids this: the browser only talks to the frontend address, so the cookies are first-party.

### Environment variables on Vercel (frontend project)

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `/api/v1` (only this, never the full backend address) |
| `BACKEND_ORIGIN` | `https://study-pilot-backend.vercel.app` (no slash at the end, no api part) |

Both are read at build time, so redeploy after changing either one.

### Environment variables on Vercel (backend project)

- `FRONTEND_URL` = `https://study-pilot-frontend-alpha.vercel.app` (no slash at the end).
- `NODE_ENV` = `production` so cookies are Secure.

### If something breaks

- Login works but you land back on the login page: `NEXT_PUBLIC_API_BASE_URL` is probably the full backend address. Set it to `/api/v1` and redeploy. In DevTools, Network tab, the login request should go to the frontend address with no preflight request before it.
- Network or CORS error: check `FRONTEND_URL` on the backend and `BACKEND_ORIGIN` on the frontend, then redeploy.
- Check the backend is alive: open `/health` on the backend address. It should show `success: true, status: ok`.
- AI features fail with 429: the free Gemini quota is used up for the day. Try again later.
- A very slow AI call, such as the first chat on a big note, can hit Vercel's time limit through the proxy. Try again or use a smaller note.

## Notes

- Auth uses httpOnly cookies with silent refresh. Route guards are UX only; the backend enforces roles.
- Never commit `.env.local`.