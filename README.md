# EkSpark Web (`ekspark`)

A calm, responsive **Next.js 15 App Router** web application for daily habits, focus sprints, AI Mentor planning, and Together accountability groups — backed by a fully typed **95-operation REST v1 API contract** client.

See [`change.md`](./change.md) for the complete reverse-engineering notes, design-token mapping, route inventory, and step-by-step build log.

## Features

- **Home / Spark Feed (`/`, `/spark/[id]`, `/saved`):** `For you` and `Friends` feeds, quick composer, badge chips, likes/charges, replies, bookmarks, delete/report menu.
- **Today (`/today`):** Mountain hero banner, natural-language task quick-add (`"Call Alex tomorrow 8pm"`), daily plan checklist, habits with streak counters, 7-day focus chart.
- **Together (`/together`, `/together/ongoing`, `/together/prizes`, `/together/[id]`):** Active plans, **Sam · New member** empty onboarding state, public/private ongoing challenge directory with approval flow, `The Little Prince` bookmark & page-60 spoiler-gated chat, `30-day reset` checklist, clickable 30-day member calendar modal, and the 7-drop **Reward Vault** with custom SVG artwork.
- **Focus (`/focus`, `/focus/group`, `/focus/group/[id]`, `/focus/leaderboard`):** Circular solo timer (`10` / `25` / `50` / Custom), simulated 3/3 seat group focus room with floating chat dock, Everyone/Friends & Today/7d/30d leaderboard.
- **AI Mentor (`/mentor`):** Scripted preview with Free (`Plan my day`) and Plus-gated (`Break down my goal`, `Review my week`) flows.
- **My Space (`/workspace`, `/calendar`, `/tasks`, `/habits`, `/notes`, `/journal`):** Month/Week/Day calendar, Open/Completed tasks, 12-week Free / 26-week Plus habit heatmaps, private notes search, 10 guided journal templates + custom Plus templates.
- **Account, Social & Auth:** `/profile`, `/friends`, `/chat`, `/plans` (EkSpark Plus preview), `/settings`, `/mobile` preview frame (`360`/`393`/`430`), and split-screen onboarding (`/welcome`, `/login`, `/join`, `/verify`, `/setup`, `/recover`).
- **Dual Theme:** Midnight (Dark) and Paper (Light) CSS variable tokens with `DM Sans` typography and Phosphor Icons.

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling:** Tailwind CSS v4 + CSS custom property design tokens
- **State & Data:** Zustand (`localStorage` persisted per demo account), TanStack Query
- **Forms & Validation:** React Hook Form, Zod, `date-fns`
- **Icons & Font:** `@phosphor-icons/react`, `DM Sans` (`next/font/google`)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3005`.

### Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local`):

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_USE_MOCK_API` | `true` for local demo state (`localStorage`), `false` to call the live REST v1 backend |
| `NEXT_PUBLIC_API_URL` | EkSpark REST v1 base URL (default: `http://127.0.0.1:3001/api/v1`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Auth origin |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase public anon/publishable key |

## Scripts

```bash
npm run dev        # Start dev server on port 3005
npm run build      # Production build
npm run start      # Start production server on port 3005
npm run lint       # Run ESLint
npm run typecheck  # Run tsc --noEmit
```

## Project Structure

```text
src/
  app/             # Next.js App Router pages (29 app pages / 34 compiled routes)
  components/      # AppShell, modals, charts, SparkCard, PrizeArtwork, auth layout
  data/            # Seed data for Maya (active) & Sam (new member) demo modes
  lib/
    api/
      contracts.ts # All 95 typed REST v1 API operations (OpenAPI 3.0.3 snapshot)
      client.ts    # Typed fetch transport (Bearer, Idempotency-Key, ApiFailure)
    design-tokens.ts
    nlp.ts         # Natural-language quick-add task parser
    utils.ts
  store/
    useEkSparkStore.ts
public/
  images/          # Generated local assets (hero-mountain, auth-scene, people sprite)
  logo/            # Brand SVG marks (dark & light)
```

## API Contract & Demo Boundaries

`src/lib/api/contracts.ts` defines all **95** client operations across 16 endpoint groups (Health, Identity, Referrals, Today, Goals, Tasks, Habits, Notes & Journal, Focus & Rankings, Friends & Blocks, Space & Sparks, Messages & Notifications, Media, Mentor & Memory, Prime & Billing, Reports & Moderation).

Together groups, challenge approvals, Reward Vault claims, and group focus rooms do not yet have v1 backend routes and stay cleanly isolated inside the local demo store.

## Contributing & Security Guidelines

- Never commit `.env` files, secrets, tokens, or real user data.
- Keep `npm run typecheck` and `npm run build` passing before pushing.
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
- Use sample data only in demo mode; remove the account switcher before production release.
