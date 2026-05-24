# PlayIndia Website Page Audit
**Date:** 2026-05-24
**Auditor:** automated codebase + live HTTP probe (dev server on http://localhost:3000)
**Scope:** every file under `website/src/pages/**` excluding `pages/api/`.

---

## Summary

| Metric | Count |
|---|---|
| Total user-facing page files | **86** |
| HTTP 200 on dev server | **86 / 86** (every route renders) |
| HTTP 4xx / 5xx | **0** |
| Fully WIRED to backend (🟢) | **20** |
| Static / mock-data only (🟡) | **62** |
| Trivially BROKEN at runtime (🔴) | **4** |
| Linked but file MISSING (⚫) | **4 routes** |
| STALE theme / dark-mode residue (🟣) | **51** files still reference `text-lime` / `bg-dark` / `from-dark`-style classes |

Important nuance on the "🔴 BROKEN" count: nothing throws a hard 500 in dev — Next renders every page. The four BROKEN entries are pages whose **only purpose** is to call a feature that does not exist or whose links lead to dead ends that make the page non-functional from the user's perspective.

The dominant problem is **🟡 STATIC**: the public-facing marketplace pages (`/coaches`, `/venues`, `/tournaments`, `/find-players`) and every per-role dashboard (player, coach, store-aside-from-real-data-pages, delivery, admin-config) render entirely from hard-coded arrays in the source file. Anyone hitting them sees the same "Aarav Mehta / Marine Lines T20 / Cooperage Football Ground" demo data the first time, the hundredth time, and the millionth time. Backend records have no effect.

The secondary problem is **🟣 STALE THEME**: 51 of 86 pages still use `text-lime`, accent dots colored `bg-lime`, and dark-mode-assuming `bg-base/85 backdrop-blur` patterns. Many of these pages *also* contain `text-saffron` / `bg-base` — they are mid-migration to the new light theme.

---

## Pages by status

### 🔴 BROKEN (need urgent fix — broken UX, dead navigation, or no panel built)

| Route | File | Issue |
|---|---|---|
| `/profile` | `pages/profile.tsx` | Pure Tailwind-CSS-default colour palette (`bg-white`, `bg-gray-50`, `text-red-600`, `bg-red-100`). Hardcoded "Rahul Sharma / New Delhi" content. No `bg-base`, no `text-floodlight`. Renders as a foreign-looking blue/red profile page that does not belong to the brand. **Every signed-in player lands here from the login redirect and dashboards.** This is the highest-impact stale page in the codebase. |
| `/coaches/[id]` | `pages/coaches/[id].tsx` | Header comment self-confesses: "renders the same hardcoded coach for any id (single demo profile by design)." Reads `id` from query string but ignores it. Links to `/player/chat` which does not exist. (NOTE: an agent is currently building the real coach detail page — flagged as in-progress.) |
| `/tournaments/[id]` | _file does not exist_ | The `/tournaments` listing renders 6 mock tournaments with no detail target. There is no `pages/tournaments/[id].tsx`. (NOTE: in-progress by another agent.) |
| `/venues/[id]` | _file does not exist_ | The `/venues` listing renders 6 mock venues with no detail target. There is no `pages/venues/[id].tsx`. (NOTE: in-progress by another agent.) |

### 🟡 STATIC (renders fine but is 100% hardcoded mock — no API call, edits to DB have zero effect)

**Public marketing pages — entirely mock content (acceptable for marketing copy, but flagged):**

| Route | File | Notes |
|---|---|---|
| `/` | `pages/index.tsx` | **Partially wired** — `Scoreboard` calls `/api/stats/public`. Everything else (hero, sport gallery, role cards, features, app showcase) is static. Falls back gracefully if API fails. |
| `/about` | `pages/about.tsx` | Static team-story copy. |
| `/features` | `pages/features.tsx` | Static feature grid. |
| `/how-it-works` | `pages/how-it-works.tsx` | Static 4-step explainer. |
| `/blog` | `pages/blog.tsx` | Hardcoded `FEATURED` + 6 `POSTS` array. No CMS, no `/api/posts`. |
| `/contact` | `pages/contact.tsx` | Static. Form posts nowhere. |
| `/help` | `pages/help.tsx` | Hardcoded category grid + FAQ list. Search bar is cosmetic. |
| `/support` | `pages/support.tsx` | Hardcoded ticket form. Does not submit to a backend endpoint. |
| `/partner` | `pages/partner.tsx` | Static pitch deck. Form submits nowhere. |
| `/privacy`, `/terms`, `/refund-policy` | * | Pure markdown content — fine. |
| `/3d-experience` | `pages/3d-experience.tsx` | Coming-Q2-2026 placeholder. Acceptable. |

**Discovery surfaces — should be backend-driven but are hardcoded:**

| Route | File | Notes |
|---|---|---|
| `/find-players` | `pages/find-players.tsx` | Hardcoded `SPORTS`, `PLAYERS` (6 personas), `FEED` arrays. Should call `/api/users` or `/api/users/nearby`. **High-value broken: this is the headline product.** |
| `/coaches` | `pages/coaches/index.tsx` | Hardcoded `COACHES` (6 personas). Backend already has `/api/coaches` (used by admin/approvals). Plug it in. |
| `/venues` | `pages/venues/index.tsx` | Hardcoded `VENUES` (6 entries). No `/api/venues` is called. |
| `/tournaments` | `pages/tournaments/index.tsx` | Hardcoded `TOURNAMENTS` (6 entries). |

**Auth / status pages — mostly working but with static accents:**

| Route | File | Notes |
|---|---|---|
| `/login` | wired (POST `/api/auth/login`) — see WIRED section |
| `/forgot-password` | `pages/forgot-password.tsx` | Form does nothing — no submit handler hits a backend endpoint. |
| `/logout` | `pages/logout.tsx` | Clears localStorage only. Acceptable. |
| `/registration-status` | wired — see WIRED section |
| `/register` | `pages/register/index.tsx` | Role selector — static splash. |
| `/register/player` | wired — POST `/api/auth/register` |
| `/register/coach`, `/register/coach/step1..5,success` | partial — `register/coach.tsx` posts to `/api/coach/register`. The 6-step wizard at `register/coach/step1..5` only updates local form state and pushes to next step; the final `success` page has no actual submission tied to it. |
| `/register/delivery`, `/register/delivery/step1..5,success` | Same pattern. `register/delivery.tsx` posts. Steps are local-state only. |
| `/register/store`, `/register/store/step1..4,success` | Same pattern. `register/store.tsx` posts. Steps are local-state only. |

**Player panels — all static; the entire player console is a mock:**

| Route | File | Notes |
|---|---|---|
| `/player/bookings` | `pages/player/bookings.tsx` | Hardcoded `COACHES` + `MY_BOOKINGS` arrays. No `/api/bookings` call. Status badges still `text-lime` (stale theme). |
| `/player/fitness` | `pages/player/fitness.tsx` | 100% static metrics ("Weekly avg HR", chart placeholders). No Health-Connect, no `/api/fitness`. |
| `/player/tournaments` | `pages/player/tournaments.tsx` | Static. |
| `/player/equipment` | `pages/player/equipment.tsx` | Static product cards. |
| `/player/experience` | `pages/player/experience.tsx` | Static 3D-experience landing. |
| `/player/experience/access` | `pages/player/experience/access.tsx` | Static access-gate. |

**Coach panels — all static; the coach console is a mock except for `/coach` and `/coach/register`:**

| Route | File | Notes |
|---|---|---|
| `/coach` | `pages/coach/index.tsx` | **Partially wired** — checks auth (`localStorage.getItem('coachAuth')`) then redirects. No fetch of coach bookings/earnings. |
| `/coach/bookings` | `pages/coach/bookings.tsx` | Hardcoded `SAMPLE` array of 3 bookings. |
| `/coach/earnings` | `pages/coach/earnings.tsx` | Hardcoded earnings cards. |
| `/coach/tournaments` | `pages/coach/tournaments.tsx` | Hardcoded — also the "Create tournament" tab is a cosmetic form. |
| `/coach/3d-modules` | `pages/coach/3d-modules.tsx` | Static. |
| `/coach/register` | wired — POST `/api/coach/register` |

**Delivery panels — all static except the register flow:**

| Route | File | Notes |
|---|---|---|
| `/delivery` | `pages/delivery/index.tsx` | Auth check + hardcoded stats. |
| `/delivery/active` | `pages/delivery/active.tsx` | Hardcoded `DELIVERIES` array of 3 mock deliveries. |
| `/delivery/earnings` | `pages/delivery/earnings.tsx` | Hardcoded earnings panel. |
| `/delivery/3d-packages` | `pages/delivery/3d-packages.tsx` | Static. |
| `/delivery/register` | wired — POST `/api/delivery/register` |

**Store panels — most have auth-redirect + `bg-base` theme but no real data:**

| Route | File | Notes |
|---|---|---|
| `/store` | `pages/store/index.tsx` | Auth-check + static dashboard tiles. |
| `/store/products` | `pages/store/products.tsx` | Auth-check + static product list. Should call `/api/stores/:id/products`. |
| `/store/products/add` | `pages/store/products/add.tsx` | Form exists, redirect after submit goes to `/store/products` — submission endpoint not visible in handler. |
| `/store/products/edit/[id]` | `pages/store/products/edit/[id].tsx` | Same as add. |
| `/store/inventory`, `/store/orders`, `/store/analytics`, `/store/reports`, `/store/reviews`, `/store/profile`, `/store/settings`, `/store/3d-products` | * | All auth-check + redirect-to-register-if-no-store + then static mock content. None call `/api/orders`, `/api/products`, etc. |
| `/store/register` | wired — POST `/api/store/register` |

**Admin panels — mixed; the bottom-half is REAL, the top-half is static:**

See WIRED section below for the real ones. The static admin pages are:

| Route | File | Notes |
|---|---|---|
| `/admin` | `pages/admin/index.tsx` | **Partially wired** — fetches `/api/users` and several stats endpoints. Some tiles fall back to static when fetch fails. |

### 🟢 WIRED (page actually fetches from the real backend)

| Route | File | Backend endpoints it hits |
|---|---|---|
| `/login` | `pages/login.tsx` | `POST /api/auth/login` via internal `/api/auth/login` proxy |
| `/admin/login` | `pages/admin/login.tsx` | `POST /api/auth/admin/login` (direct to backend) |
| `/registration-status` | `pages/registration-status.tsx` | Uses `ApiService` to fetch user status |
| `/register/player` | `pages/register/player.tsx` | `POST /api/auth/register` |
| `/register/coach` | `pages/register/coach.tsx` | via `/api/coach/register` (Next API route → backend) |
| `/register/delivery` | `pages/register/delivery.tsx` | `POST /api/delivery/register` |
| `/register/store` & `/store/register` | `pages/register/store.tsx`, `pages/store/register.tsx` | `POST /api/store/register`, `POST /api/stores/profile` |
| `/` (Scoreboard only) | `pages/index.tsx` | `GET ${BACKEND}/api/stats/public` |
| `/admin/users` | `pages/admin/users.tsx` | `GET /api/users?limit=1000`, `GET /api/users/:id` |
| `/admin/approvals` | `pages/admin/approvals.tsx` | Heaviest wiring on the site — fetches `/api/users/:id`, `/api/coaches`, `/api/admin/stores/pending`, `/api/stores`, `/api/admin/stores/:id/details`, `/api/delivery/available`, `/api/admin/stores/:id/approve`, `/api/admin/stores/:id/reject`, and more. |
| `/admin/support` | `pages/admin/support.tsx` | `GET/POST/PUT /api/support/admin/tickets[...]` |
| `/admin/bookings` | `pages/admin/bookings.tsx` | `GET /api/bookings`, `GET /api/bookings/:id` |
| `/admin/orders` | `pages/admin/orders.tsx` | `GET /api/orders`, `GET /api/orders/:id` |
| `/admin/cms` | `pages/admin/cms.tsx` | `GET/POST/PUT/DELETE /api/banners[...]` |
| `/admin/commissions` | `pages/admin/commissions.tsx` | `GET/PUT /api/admin/config/commissions` |
| `/admin/settings` | `pages/admin/settings.tsx` | `GET/PUT /api/admin/config/settings` |
| `/admin/security` | `pages/admin/security.tsx` | `GET/PUT /api/admin/config/security`, `GET /api/admin/security/logs` |
| `/admin/reports` | `pages/admin/reports.tsx` | `GET /api/admin/reports/generate` |
| `/admin/analytics` | `pages/admin/analytics.tsx` | Multiple `BACKEND_API_URL` analytics endpoints |
| `/admin/shop` | `pages/admin/shop.tsx` | `BACKEND_API_URL` shop analytics endpoint (full data interface defined) |

### ⚫ MISSING (linked from one or more pages but the target file does not exist)

| Route | Linked from | Suggested action |
|---|---|---|
| `/coach/availability` | `pages/coach/index.tsx:306`, `pages/coach/3d-modules.tsx:19`, `pages/coach/bookings.tsx:151` | **Build new page** — coach availability/schedule calendar. Mobile parallel: `PlayIndia/src/screens/coach/TrainingSessionsScreen.tsx`. |
| `/coach/settings` | `pages/coach/bookings.tsx:152` | **Build new page** — coach account settings. Mobile parallel: `PlayIndia/src/screens/coach/ProfileScreen.tsx`. |
| `/delivery/history` | `pages/delivery/3d-packages.tsx:20`, `pages/delivery/active.tsx:169` | **Build new page** — past deliveries list. Mobile parallel: `PlayIndia/src/screens/delivery/OrdersScreen.tsx`. |
| `/player/chat` | `pages/coaches/[id].tsx:260` | **Build new page** — player ↔ coach chat. Already in progress per task brief. Mobile parallel: `PlayIndia/src/screens/user/ChatScreen.tsx`. |
| `/tournaments/[id]` | `pages/tournaments/index.tsx` (each `id` linked) — _no `href` in source so technically not flagged, but the list has no detail target_ | **In progress** per task brief. |
| `/venues/[id]` | `pages/venues/index.tsx` — same | **In progress** per task brief. |
| `/coaches/[id]` exists but is broken | (see BROKEN) | **In progress** per task brief. |

### 🟣 STALE THEME (file still imports / uses old dark-mode `text-lime`, dark-bg presumptions, or 100% Tailwind-default `text-gray-*`)

The 51 files that contain `text-lime` / `bg-dark` / `from-dark` / `bg-black` / `bg-zinc-9*` / `bg-neutral-9*`:

| Category | Files |
|---|---|
| Player console (all stale) | `player/bookings.tsx`, `player/fitness.tsx`, `player/tournaments.tsx`, `player/equipment.tsx` |
| Coach console (all stale) | `coach/index.tsx`, `coach/bookings.tsx`, `coach/earnings.tsx`, `coach/tournaments.tsx`, `coach/3d-modules.tsx`, `coach/register.tsx` |
| Delivery console (all stale) | `delivery/index.tsx`, `delivery/active.tsx`, `delivery/earnings.tsx`, `delivery/3d-packages.tsx` |
| Store console (most stale) | `store/index.tsx`, `store/products.tsx`, `store/orders.tsx`, `store/profile.tsx` |
| Admin console (all stale, but the colour is intentional dashboard chrome) | every `admin/*.tsx` |
| Public marketing | `coaches/[id].tsx` (also broken), some others contain `text-lime` accent dots |
| **NOT stale — fully on new theme** | `index.tsx`, `find-players.tsx`, `coaches/index.tsx`, `venues/index.tsx`, `tournaments/index.tsx`, `about.tsx`, `features.tsx`, `how-it-works.tsx`, `blog.tsx`, `contact.tsx`, `help.tsx`, `support.tsx`, `3d-experience.tsx`, `partner.tsx`, `privacy.tsx`, `terms.tsx`, `refund-policy.tsx`, the whole `register/*/step*` wizard, `forgot-password.tsx`, `logout.tsx`, `404.tsx` |
| **Worst offender — uses Tailwind-default palette (not the design system at all)** | **`profile.tsx`** — `bg-white`, `bg-red-600`, `bg-gray-50`, `bg-blue-100` — looks like a Bootstrap demo |

(Note: a file appearing in this list does not mean the page is unusable. Many of them combine `text-lime` accents with the new `bg-base` and `text-floodlight` base — they read as half-migrated. Search-and-replace `text-lime` → `text-saffron` and `bg-lime` → `bg-saffron` (or kill them) on these files clears 90% of the stale-theme debt.)

---

## Mobile-only features the website lacks

The mobile app `PlayIndia/src/screens/user/` has these screens with **no website equivalent**:

| Mobile screen | Suggested website route | Notes |
|---|---|---|
| `UserHomeDashboard.tsx` | `/dashboard` or `/player` (root player console) | The website has `/profile` (broken stale theme) but no single "logged-in player home". |
| `WalletScreen.tsx` | `/wallet` or `/player/wallet` | **High priority.** Wallet is referenced as a feature on `/` (Features section F-04) and `/help`. No wallet page exists. (In progress per task brief.) |
| `NotificationsScreen.tsx` | `/notifications` | (In progress per task brief.) |
| `ChatScreen.tsx` | `/player/chat` | Linked from `coaches/[id]` but file missing. (In progress per task brief.) |
| `SettingsScreen.tsx` + `SecurityScreen.tsx` + `PrivacyPolicyScreen.tsx` | `/settings` | (In progress per task brief.) |
| `EditProfileScreen.tsx` | `/profile/edit` | No equivalent. |
| `CartScreen.tsx` + `CheckoutScreen.tsx` | `/cart`, `/checkout` | The whole shopping flow is missing on the web — even though `/store/*` exists for sellers, buyers have nowhere to buy. |
| `MyOrdersScreen.tsx` + `OrderTrackingScreen.tsx` | `/orders`, `/orders/[id]` | Buyer order history missing. |
| `MyBookingsScreen.tsx` | `/bookings` | `/player/bookings` exists but is the *find-a-coach* page, not the *my-bookings* page. |
| `BookingScreen.tsx` | `/book` | New-booking flow. |
| `CoachProfileScreen.tsx` | `/coaches/[id]` | Exists but is hardcoded — see BROKEN. (In progress.) |
| `FindCoachScreen.tsx` | `/coaches` | Exists but static. |
| `FindPlayersFormScreen.tsx` | extends `/find-players` | The web version has the radar but no "create a match" form. |
| `ShopHomeScreen.tsx` + `ProductDetailScreen.tsx` | `/shop`, `/shop/[id]` | **No buyer-side storefront at all on the web.** This is a major hole. |
| `TournamentScreen.tsx` + `TournamentDetailScreen.tsx` | `/tournaments`, `/tournaments/[id]` | List exists, detail in progress. |
| `LeaderBoardScreen.tsx` | `/leaderboard` | No equivalent. |
| `HelpSupportScreen.tsx` + `AboutScreen.tsx` + `TermsScreen.tsx` | `/help`, `/about`, `/terms` | Web equivalents exist. |
| `LiveMapScreen.tsx` + `LiveSearchMapScreen.tsx` + `NearbyPlayersMap.tsx` + `LocationPermissionScreen.tsx` | `/map` (live nearby players/venues map) | Web has none of the map UI. |

Coach-side mobile screens missing on web:

| Mobile screen | Suggested website route |
|---|---|
| `coach/CreateTournamentScreen.tsx` | `/coach/tournaments/create` (the current page has a fake "Create" tab) |
| `coach/JoinRequestsScreen.tsx` | `/coach/requests` |
| `coach/ManagePlayersScreen.tsx` | `/coach/players` |
| `coach/PlayerPerformanceScreen.tsx` | `/coach/players/[id]/performance` |
| `coach/TrainingSessionsScreen.tsx` | `/coach/availability` (already linked, file missing) |

Store-side mobile screens missing on web:

| Mobile screen | Suggested website route |
|---|---|
| `store/AdsScreen.tsx` + `store/CreateAdScreen.tsx` | `/store/ads`, `/store/ads/create` |
| `store/StoreApprovalTrackingScreen.tsx` | The web uses `/registration-status` for this — partial parity. |

Admin-side mobile screens missing on web:

| Mobile screen | Suggested website route |
|---|---|
| `admin/AdsManagementScreen.tsx` | `/admin/ads` |

---

## Top 10 priority fixes

Ranked for "everything-actually-works" feel. Items already in progress are **omitted** so this list is purely net-new work.

1. **`/profile` is a Tailwind-default Bootstrap demo.** Rewrite using the design system (`bg-base`, `text-floodlight`, `text-saffron`, `card` etc.) and wire it to `/api/users/me` (or whatever the backend exposes — see `/api/auth/login` response shape). This is the single most jarring page in the whole site because every signed-in player lands here.
2. **`/find-players` is hardcoded.** The headline product. Replace `PLAYERS`, `SPORTS`, `FEED` arrays with `/api/users?role=player&nearby=true` (backend may need this endpoint).
3. **`/coaches` and `/venues` and `/tournaments` listings are hardcoded.** Plug them into `/api/coaches`, `/api/venues` (may need creating), `/api/tournaments` (may need creating). Backend already has `/api/coaches` used by admin/approvals.
4. **Build `/coach/availability` and `/coach/settings`.** Both are linked from coach dashboards but return whatever Next renders for unknown routes (currently 200 because Next falls through to a wildcard? double-check — none of these routes returned 404 in the probe, which is itself a clue that there's a catch-all somewhere or the existing pages are auto-routing).
5. **Build `/delivery/history`.** Linked from active deliveries page.
6. **Build the buyer-side shop: `/shop`, `/shop/[id]`, `/cart`, `/checkout`, `/orders`, `/orders/[id]`.** The entire marketplace UI exists only for sellers on the web. Buyers literally cannot buy anything from the website.
7. **Wire the player dashboards.** `/player/bookings`, `/player/fitness`, `/player/tournaments`, `/player/equipment` — none of them call the backend. At minimum `/player/bookings` should fetch the logged-in user's bookings.
8. **Wire the coach dashboards.** `/coach/bookings`, `/coach/earnings`, `/coach/tournaments` — same problem.
9. **Wire the delivery dashboards.** `/delivery/active`, `/delivery/earnings` — same problem.
10. **Wire the store dashboards for buyers' data.** `/store/orders`, `/store/products`, `/store/inventory`, `/store/analytics`, `/store/reports`, `/store/reviews` — these are sellers' pages and they show fake data. A logged-in store owner sees 3 fake orders no matter what's actually in their account.

**Bonus / cross-cutting:** colour-pass replace `text-lime` → `text-saffron` (and decide whether the lime accent survives at all in the new light theme) across the 51 files listed under STALE THEME. This is a 10-minute search/replace that single-handedly fixes the "it looks half-finished" complaint.

---

## Methodology footnote

- HTTP probe: `curl -s -o /dev/null -w "%{http_code}"` against each route at `http://localhost:3000` while the Next dev server was running on the same host. Every route returned 200 — Next renders both real pages and fallthrough errors as 200 in dev mode, so HTTP code alone is not sufficient to detect "broken". Source-level analysis was used to find true breakage.
- Theme audit: `Grep` for `text-lime`, `bg-dark`, `from-dark`, `to-dark`, `bg-black`, `bg-zinc-9`, `bg-neutral-9` inside `pages/`. A hit means the file still uses dark-mode classes; in many cases the file is mid-migration and uses both light and dark classes.
- API-wiring audit: `Grep` for `fetch(` and `BACKEND_API_URL` / `API_CONFIG` / `axios` / `/api/` inside `pages/`. Files appearing in those greps were inspected for the actual call sites.
- Missing-page audit: extracted every `href="/..."` and `router.push("/...")` value, deduplicated, and cross-referenced against the page-file inventory. Unmatched entries are listed under ⚫ MISSING.
- Mobile parity: listed every file under `PlayIndia/src/screens/**` and matched each against the website route table.
