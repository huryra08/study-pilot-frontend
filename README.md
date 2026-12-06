# StudyPilot Frontend

Next.js 16 (App Router) + Tailwind 4 + shadcn/ui + TanStack Query/Form + Recharts.

## Run locally
1. Start the backend first (`npm run dev` in study-pilot-backend, port 5000).
   Backend `.env` must have `FRONTEND_URL=http://localhost:3000`.
2. In this folder:
   ```bash
   npm install
   cp .env.example .env.local   # NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
   npm run dev
   ```
3. Open http://localhost:3000

## Pages
Public: landing, login, register, forgot/reset password.
Student: dashboard, subjects, notes (upload), flashcards (+study), quizzes, AI chat, revision planner, search, profile.
Admin (ADMIN/SUPER_ADMIN): overview, users, notes, AI usage/cost, activity.

## Notes
- Auth uses httpOnly cookies with silent refresh. Route guards are UX only; the backend enforces roles.
- Never commit `.env.local`.
