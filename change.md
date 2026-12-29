# EkSpark Next.js Web Application — Complete Change & Reverse-Engineering Log (`change.md`)

**Created:** 2026-12-29  
**Source Prototype:** `https://ekspark-design.deepokapi32768.chatgpt.site/`  
**API Contract:** `https://app.notion.com/p/EkSpark-Frontend-Backend-API-Contract-445351fa93e6810fb984d94cb7c8cda2` (REST v1 · Contract 1.0.0 · OpenAPI 3.0.3 · Snapshot `a4ae796` · 95 client operations)  
**Target Directory:** `/Users/bhuvi/Territory/ekspark-web` (isolated from the existing Territory project)

---

## 1. Summary: What, How, and Why

| Dimension | Details |
|---|---|
| **What** | Full reverse-engineered clone of the **EkSpark** web & mobile-responsive application built in **Next.js 15 App Router**, React 19, TypeScript (strict), Tailwind CSS v4, Zustand, TanStack Query, and Phosphor Icons. Includes all 25+ interactive screens, Midnight (Dark) & Paper (Light) themes, Maya & Sam demo account switcher, Reward Vault, Focus Solo & Group Rooms, AI Mentor preview, My Space suite, Auth flows, and a fully typed **95-operation REST v1 API client**. |
| **How** | Inspected every route, modal, computed style token, sprite sheet, and interactive flow on the live prototype in a real browser (`1440×900` desktop and `390×844` mobile), extracted every single section & endpoint from the public Notion API Contract page, generated matching local visual assets (`hero-mountain.jpg`, `auth-scene.jpg`, `people.jpg` 3×3 portrait sprite), crafted bespoke SVG brand logos and all 7 Reward Vault ticket illustrations, and built a modular Next.js App Router codebase with `localStorage`-persisted state (`ekspark_web2`). |
| **Why** | The original site is a vanilla HTML/CSS/JS SPA using hash routes and inline handlers. Rebuilding it in **Next.js App Router + TypeScript + Tailwind + Zustand + TanStack Query** directly follows Section 01–02 of the EkSpark Notion Frontend Implementation Guide, makes every screen type-safe and production-ready for the REST v1 API, preserves zero external hotlink breakage via local assets, and keeps the existing **Territory** project untouched. |

---

## 2. Step-by-Step Build Log

### Step 1 — Reverse Engineering the Live EkSpark Prototype
- **What:** Explored `https://ekspark-design.deepokapi32768.chatgpt.site/` across desktop (`1440×900`), mobile (`390×844` / `484×835`), `/mobile.html`, both demo modes (`Maya · Active member`, `Sam · New member`), Dark & Paper themes, and Free vs. EkSpark Plus states.
- **How:** Clicked through every nav item, sub-tab, modal, composer, timer, chat room, prize ticket, and auth screen. Captured CSS custom properties, layout dimensions (`226px`/`83px` sidebar, `84px` header, `304px–320px` right aside, `68px` mobile bottom bar), typography (`DM Sans`), and all seeded copy.
- **Why:** Ensures exact visual parity, copy accuracy, and complete feature coverage without guessing or inventing UI behavior.

### Step 2 — Deep Reading of the Notion API Contract (All 95 Operations)
- **What:** Extracted the complete Notion doc including Frontend Implementation Guide sections `01–07`, shared types, headers, pagination rules (`limit` 1–50, opaque cursor max 64, UUID DESC vs. sequence DESC), `Idempotency-Key` rules, shared HTTP failure codes (`400`, `401`, `403`, `404`, `409`, `413`, `415`, `422`, `429`, `500`, `503`), and all **16 endpoint groups**:
  1. Health (`2`)
  2. Identity and preferences (`6`)
  3. Referrals and campaign analytics (`3`)
  4. Dashboard and calendar (`1`)
  5. Goals (`5`)
  6. Tasks (`5`)
  7. Habits and streaks (`6`)
  8. Notes and journal (`8`)
  9. Focus and rankings (`8`)
  10. Friends and blocks (`8`)
  11. Space and Sparks (`14`)
  12. Messages and notifications (`8`)
  13. Media and avatars (`3`)
  14. Mentor and memory (`12`)
  15. Prime and billing (`3`)
  16. Reports and moderation (`3`)
  - **Total:** **95 client operations** typed in `src/lib/api/contracts.ts` and implemented in `src/lib/api/client.ts`.
- **Why:** Keeps UI development aligned with the real backend contract while honoring the explicit boundary stated in Section 06: **Together groups, challenge approvals, reward claims, and group focus rooms** do not yet have production v1 API routes and remain cleanly separated behind local state/demo mode.

### Step 3 — Visual Assets & Brand Identity
- **What:** Created matching local assets inside `ekspark-web/public/`:
  - `public/logo/logo-dark.svg` & `public/logo/logo-light.svg` — Rounded lowercase `e` with lightning cut and yellow `#FFDA36` tip.
  - `public/images/hero-mountain.jpg` — Generated flat-vector emerald layered hills + warm rising golden sun + winding cream path (matching the Today, Focus, and Sam Together hero cards).
  - `public/images/auth-scene.jpg` — Generated dark midnight-emerald starry hills scene for split-screen auth routes (`/welcome`, `/login`, `/join`, `/verify`, `/setup`, `/recover`).
  - `public/images/people.jpg` — Generated seamless 3×3 portrait grid of 9 diverse young Indian adults, rendered via CSS `background-position` in `src/components/layout/Avatar.tsx`.
  - `src/components/prizes/PrizeArtwork.tsx` — 7 custom illustrated SVG drops for the Reward Vault tickets (`Chocolate cig`, `Double burger`, `The relapse pillow`, `Unsent letter`, `Chocolate bar`, `Decaf betrayal`, `Getaway cab`).
- **Why:** Zero external image dependencies, crisp Retina rendering, offline-safe, and legally clean while matching the exact visual personality of the prototype.

### Step 4 — Project Scaffolding & Design Tokens
- **What:** Initialized `/Users/bhuvi/Territory/ekspark-web` with:
  - `package.json` (`next ^15.3.2`, `react ^19.1.0`, `tailwindcss ^4.1.4`, `zustand ^5.0.3`, `@tanstack/react-query ^5.74.4`, `@phosphor-icons/react ^2.1.7`, `react-hook-form ^7.56.1`, `zod ^3.24.3`, `date-fns ^4.1.0`, `clsx`, `tailwind-merge`).
  - `tsconfig.json` (strict mode + `@/*` path alias).
  - `next.config.ts`, `postcss.config.mjs`, `.env.example`.
  - `src/app/layout.tsx` — Loads `DM Sans` (`400`, `500`, `600`, `700`) via `next/font/google` and mounts `AppProviders`.
  - `src/app/globals.css` — Exact CSS custom properties for **Midnight (Dark)** (`#0D1117`, `#171E27`, `#11161D`, `#F6F8FA`, `#A0ADBC`, `#29323D`, `#00E6A0`, `#11392F`, `#FFDA36`, `#FF858D`) and **Paper (Light)** (`#FFFFFF`, `#F4F7FA`, `#101721`, `#536172`, `#E1E7EC`, `#007452`, `#DCF9EE`, `#825200`, `#BB2440`).
  - `src/lib/design-tokens.ts` — Exported JS token mirror for charts/scripts.
  - `src/lib/utils.ts` — `cn`, duration formatting, UUID generator, local date helper, relative timestamps.
  - `src/lib/nlp.ts` — Natural-language task parser (`"Call Alex tomorrow 8pm"` → `{ title: "Call Alex", date: "2026-12-30", time: "20:00" }`).

### Step 5 — Typed REST v1 API Layer (`src/lib/api/`)
- **What:**
  - `src/lib/api/contracts.ts`: All TypeScript request/response interfaces, enums, pagination wrappers, `ApiFailure`, and `EKSPARK_API_OPERATIONS` (95-item manifest).
  - `src/lib/api/client.ts`: `eksparkApi` fetch wrapper supporting `NEXT_PUBLIC_API_URL`, Bearer token injection (`configureAuthTokenProvider`), `Idempotency-Key`, URL-encoded path/query params, strict JSON omission on bodyless requests, and typed `EkSparkApiError`.
- **Why:** Allows switching seamlessly from the local prototype adapter to the real backend API once `NEXT_PUBLIC_USE_MOCK_API=false` and Supabase Auth are configured.

### Step 6 — Seed Data & Persisted Zustand Store
- **What:**
  - `src/data/seedData.ts`: Complete deterministic seed data for **Maya · Active member** (13 Sparks, 5 friends + 3 discover profiles, 12 tasks Dec 23–Jan 6, 3 habits with 84-day history, 3 active Together plans, 6 activity templates, 3 ongoing challenges, 7 Reward Vault drops, 10 journal templates, 5 DM threads, 3 notifications, 3 focus sessions, 7-day focus minutes totaling `7h 00m`) and **Sam · New member** (fresh account, public Sparks only, zero habits/friends/messages).
  - `src/store/useEkSparkStore.ts`: Persists to `localStorage` under `ekspark_web2_<mode>` (separate keys per account, mirroring Section 05's account-isolation rule). Clears TanStack Query cache automatically in `AppProviders.tsx` on account switch.
  - Handles all interactive flows: Spark create/like/save/reply/delete, Task CRUD + NLP quick-add + completion win modal, Habit CRUD + check-in/undo + streak updates, Notes & Journal CRUD + custom Plus templates, Friend add/search, Direct Messages, Notifications read/mark-all, Together plan creation/check-in/undo/checklist/bookmark/spoiler-gated chat/invite accept & decline/private join request-withdraw-approve-decline, Solo timer (start/pause/reset/finish demo with live ranking update), Group focus room (blocks entry if solo timer active), AI Mentor Free vs. Plus gates, and Referral code (`ADESH25`) modal.

### Step 7 — Layout Shell, Hash Router Bridge & Global Modals
- **What:**
  - `src/components/providers/AppProviders.tsx`: Mounts `QueryClientProvider`, hydrates store, runs unified 1-second timer tick for solo & group rooms, and bridges hash URLs (`/?demo=new#feed`, `/?demo=full#together/prizes`, `#login`, etc.) directly to Next.js App Router pages.
  - `src/components/layout/AppShell.tsx`: Sticky desktop sidebar (`226px` full on `>=1280px` / `76px` icon rail on `768–1279px`), sticky `84px` top header with running solo timer pill, `Demo ▾` switcher, Paper/Midnight toggle, Notifications bell, avatar popover, Messages shortcut, and `68px` fixed 5-tab mobile bottom nav (`Together`, `Spark`, `Mentor`, `Focus`, `My Space`) plus mobile Create Spark FAB.
  - `src/components/modals/GlobalModals.tsx`: Implements all 19 interactive modals with `Escape` key dismissal, backdrop click close, bottom-sheet mobile presentation, and focus rings (`CreateSpark`, `DemoSwitch`, `Notifications`, `InviteFriends`, `Win`, `PlusUpsell`, `StartTogether`, `CustomFocus`, `AddTask`, `EditHabit`, `EditGoal`, `EditProfile`, `NewNote`, `NewJournal`, `NewJournalTemplate`, `MemberCalendar`, `MentorPrompts`, `CreateMarathon`, `JoinGroupLink`).
  - `src/components/SparkCard.tsx`, `src/components/RightAside.tsx`, `src/components/FocusTabs.tsx`, `src/components/SpaceTabs.tsx`, `src/components/charts/WeeklyFocusChart.tsx`, `src/components/charts/HabitHeatmap.tsx`, `src/components/ProfileView.tsx`, `src/components/ChatView.tsx`, `src/components/AuthSplitLayout.tsx`.

### Step 8 — Complete Page Inventory (29 App Router Routes)

| Route | Hash Equivalent | Purpose & Key Features |
|---|---|---|
| `/` | `#feed`, `#feed/friends` | Home / Spark feed with `For you` & `Friends` tabs, quick composer, badge chips, likes/replies/bookmarks, right Focus & Today aside |
| `/spark/[id]` | `#spark/<id>` | Spark detail thread + reply composer |
| `/saved` | `#saved` | Bookmarked Sparks list & empty state |
| `/today` | `#today` | Mountain hero banner, NLP quick-add task input, Today's plan, Habits (`1/3`), 7-day chart & friends aside |
| `/together` | `#together` | Active/Finished/Prizes tabs, Ongoing pill, `+ Create`, **Sam** empty onboarding hero, **Maya** active plans, pending join requests approval card, Weekend escapes sample invite, 6 templates, mobile combined Daily habits + Today's plan |
| `/together/ongoing` | `#together/ongoing` | Public/Private filterable directory, direct join (`Morning walk club`), private request/pending/withdraw (`Phone-free mornings`) |
| `/together/prizes` | `#together/prizes` | Retro **Reward Vault** with all 7 perforated pastel tickets & SVG artwork (tap to preview unlock) |
| `/together/[id]` | `#together/<id>` | Plan detail, check-in/undo, clickable member 30-day calendar modal, `The Little Prince` bookmark & page-60 spoiler-gated chat, `30-day reset` 6-item checklist, `request` sample invite accept/decline, quick chat chips |
| `/mentor` | `#mentor` | AI Mentor scripted preview, `Plan my day` (Free), `Break down my goal` & `Review my week` (Plus-gated with upsell modal), reset thread, goal & Plus aside |
| `/focus` | `#focus` | Circular SVG countdown dial, 10/25/50/Custom, task selector, Start/Pause/Reset/Finish demo, live history & leaderboard update |
| `/focus/group` | `#group` | Group focus lobby, Create marathon modal, Join with link modal, Study sprint demo card |
| `/focus/group/[id]` | `#group/demo` | 3/3 seat room (Maya, Aditi, Rohan simulated rings), Start/Pause, 5-min break, Stop round, floating Room chat dock, Leave confirm |
| `/focus/leaderboard` | `#leaderboard` | Everyone/Friends & Today/7d/30d filters, Top 3 podium, full ranking table, standing & privacy link |
| `/workspace` | `#workspace` | My Space hub, MY GOAL hero, 5 cards (Tasks, Calendar, Habits, Notes, Journal), 7-day chart |
| `/calendar` | `#calendar` | December 2026 Month / Week / Day calendar with color-coded Task/Event dots & selected-day side panel |
| `/tasks` | `#tasks` | Open/Completed tabs, Add/Toggle/Delete tasks |
| `/habits` | `#habits` | Contribution heatmaps (`12 weeks` Free / `26 weeks` Plus) with check-in toggle & Edit modal |
| `/notes` | `#notes` | Private notes search, add, delete, empty state |
| `/journal` | `#journal` | Private journal, 10 guided templates, mood picker, Plus custom template creator |
| `/profile` & `/profile/[uid]` | `#profile`, `#profile/<uid>` | Cover banner, edit profile modal, message/friend actions, Sparks / Progress / About tabs |
| `/friends` | `#friends` | Friends / Discover / Sent tabs, search, Add friend, Invite friends referral card (`ADESH25`) |
| `/chat` & `/chat/[uid]` | `#chat`, `#chat/<uid>` | 1:1 Direct Messages with 5 friend threads & live message send |
| `/plans` | `#plans` | EkSpark Plus subscription preview (`Monthly ₹99` / `Yearly ₹999 · Save ₹189`), demo activation toggle + contract note on REST v1 `₹149` Prime |
| `/settings` | `#settings` | Demo account switcher, `/mobile` preview link, Subscription, Paper/Midnight toggle, Hide from rankings, Edit profile, Invite friends, Auth preview links |
| `/mobile` | `/mobile.html` | Interactive mobile frame preview with `360` / `393` / `430` width switcher & Desktop view link |
| `/welcome`, `/login`, `/join`, `/verify`, `/setup`, `/recover` | `#welcome`..`#recover` | Split-screen auth/onboarding flow with starry emerald mountain illustration & demo code `123456` |

---

## 3. Intentional Fixes & Spec Improvements Over Prototype

1. **Journal modal `Mood` label wrapping bug fixed:** On the live prototype, the `<select>` label `"Mood"` wrapped across two lines (`"Mo / od"`). In `GlobalModals.tsx` (`NewJournalModal`), we placed `Entry date` and `Mood` in a responsive 2-column stacked grid with `whitespace-nowrap`.
2. **Habits heatmap expansion wired to EkSpark Plus:** On the live prototype, activating Plus did not expand the `#habits` header from `"12 weeks"` to `"26 weeks"`. Our `src/app/habits/page.tsx` dynamically renders **26 weeks** when `isPlus` is active and **12 weeks** on Free.
3. **Price discrepancy documented explicitly:** The live prototype displays `₹99/month` or `₹999/year` (`EkSpark Plus`), while the Notion REST v1 contract `GET /api/v1/plans` returns `code: "prime"`, `amount_minor: 14900` (`₹149/month`). Both are transparently shown on `/plans` and typed accurately in `src/lib/api/contracts.ts`.
4. **Full keyboard focus & reduced motion:** Every interactive control uses visible `:focus-visible` outlines (`3px solid var(--link)`), and `globals.css` honors `prefers-reduced-motion: reduce`.
5. **Territory workspace preserved:** Nothing inside `TerritoryMobile/`, `backend/`, `database/`, or `docs/` was modified.

---

## 4. Verification Status

| Check | Command | Result |
|---|---|---|
| API contract manifest | `python3` count of `EKSPARK_API_OPERATIONS` | **VERIFIED** — `95` total, `95` unique REST v1 operations |
| TypeScript typecheck | `npm --prefix /Users/bhuvi/Territory/ekspark-web run typecheck` | **VERIFIED** — Exit `0` (0 errors) |
| Production Next.js build | `npm --prefix /Users/bhuvi/Territory/ekspark-web run build` | **VERIFIED** — Exit `0` (`31/31` static pages generated, 34 routes compiled in `6.2s`, zero warnings/errors) |
| Live browser QA (`1440×900` & mobile) | `http://localhost:3005` | **VERIFIED** — 0 console errors, 0 broken images, 0 horizontal overflow on desktop; verified `/`, `/today`, `/together`, `/together/prizes`, `/focus`, `/mentor`, Sam account switch, Paper/Midnight themes |

### Post-QA Polish Fixes Applied
1. **`src/components/charts/WeeklyFocusChart.tsx`:** Added `h-full` and `justify-end` to each bar column (and `flex-1` to the inner wrapper) so the 7 vertical weekly focus bars scale cleanly to their full proportional height across `/today`, `/focus`, `/focus/leaderboard`, `/workspace`, and `/profile`.
2. **`src/app/page.tsx`:** Added `whitespace-nowrap shrink-0` and tighter mobile padding to the `For you` / `Friends` tab pills so `For you` stays on a single line at narrow mobile widths (`390–484px`).
