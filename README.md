# Ginosko v1 (Phase 1 scaffold)

Structured understanding workspace built with Next.js App Router.

## What this phase includes
- App shell (sidebar + top bar)
- Home screen + quick topic creation
- Workspace shell + mode tabs
- Understand mode with structured topic overview generation endpoint
- Supabase SQL schema migration + RLS policies
- Auth page scaffolds with working Supabase login/signup forms

---

## 1) Prerequisites

- Node.js 20+
- npm 10+
- Supabase project (free tier is enough for local development)

---

## 2) Environment setup (required)

1. Copy the template:

```bash
cp .env.example .env.local
```

2. Open `.env.local` and fill each required value.

> The `.env.example` file contains detailed comments telling you exactly where each key comes from and how it is used.

Required values:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Optional but recommended:
- `OPENAI_API_KEY` (for live AI output)
- `OPENAI_MODEL` (defaults to `gpt-4o-mini`)

---

## 3) Install dependencies

```bash
npm install
```

---

## 4) Validate setup before running

```bash
npm run setup:check
```

This checks whether `.env.local` exists and required keys are present.

---

## 5) Supabase database setup

1. Create a Supabase project.
2. Open SQL editor.
3. Run migration file:
   - `supabase/migrations/202604090001_initial_schema.sql`
4. Confirm tables and RLS policies are created.

---

## 6) Supabase auth setup (important)

In Supabase dashboard:

1. Go to **Authentication → Providers** and enable Email provider.
2. Go to **Authentication → URL Configuration** and add allowed URLs:
   - `http://localhost:3000`
   - `http://localhost:3000/login`
   - `http://localhost:3000/signup`

Without this, signup email confirmation redirects may fail.

---

## 7) Run the app

```bash
npm run dev
```

Open: `http://localhost:3000`

---

## 8) First functional smoke test

1. Visit `/signup` and create an account.
2. Confirm email if Supabase confirmation is enabled.
3. Visit `/login` and sign in.
4. Go to `/home`.
5. Click **Quick Add** and create a topic.
6. Open the topic workspace in **Understand**.
7. Click **Generate Overview**.

If `OPENAI_API_KEY` is missing, fallback overview text is returned by design.

---

## Scripts

- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — lint checks
- `npm run typecheck` — TypeScript checks
- `npm run setup:check` — validate local env file and required keys
