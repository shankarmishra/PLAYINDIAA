# Website ↔ Backend Disconnect Fixes — Design

**Date:** 2026-05-24
**Scope:** PlayIndia Next.js website ↔ Express backend
**Author:** Claude (audit + design)

## Goal

The user reported "multiple things are not connected between frontend and backend". A full audit confirms ~30 disconnects across 4 categories. This spec lays out a batched, low-risk fix plan that:

- Touches **local code only** (no Render deploy, no credential rotation)
- Leaves UI design alone except where the user explicitly OKs improvements
- Keeps TODO admin stub pages alive (wires them, doesn't delete)
- Splits work into independently-reviewable batches so we can stop or re-scope between batches

## Audit Findings — Confirmed Disconnects

### Category A: Path mismatches (frontend calls a path that almost-exists in backend under a different name)

| # | Website calls | Backend has | File:line |
|---|---|---|---|
| A1 | `GET /api/stores/profile` | `GET /api/stores/profile/me` | `store.routes.js:24` — multiple website pages |
| A2 | `GET /api/admin/support/tickets` | `GET /api/support/admin/tickets` | `support.routes.js:28` — `admin/support.tsx:63` |
| A3 | `PUT /api/admin/support/tickets/:id` | `PUT /api/support/admin/tickets/:id/status` | `support.routes.js:30` — `admin/support.tsx:101` |
| A4 | `POST /api/admin/support/tickets/:id/message` | `POST /api/support/admin/tickets/:id/message` | `support.routes.js:32` — `admin/support.tsx:141` |
| A5 | `GET /api/admin/banners` | `GET /api/banners/all` (admin) | `banner.routes.js:23` — `admin/cms.tsx:57` |
| A6 | `POST /api/admin/banners` | `POST /api/banners` (admin) | `banner.routes.js:24` — `admin/cms.tsx:131` |
| A7 | `PUT /api/admin/banners/:id` | `PUT /api/banners/:id` (admin) | `banner.routes.js:25` — `admin/cms.tsx:161` |
| A8 | `GET /api/bookings/my` | `GET /api/bookings/user` | `booking.routes.js:16` — `utils/api.ts:326` |
| A9 | `POST /api/bookings/create` | `POST /api/bookings` | `booking.routes.js:15` — `utils/api.ts:330` |
| A10 | `PUT /api/orders/:id` (from store role) | `PUT /api/orders/:id/status` (seller scope) | `order.routes.js:48` — `store/orders.tsx:128` |
| A11 | `GET /api/auth/profile` | `GET /api/auth/me` (no `/profile`) | `auth.routes.js:35` — `utils/api.ts:129` |

**Fix:** Rename the URLs in website code. No backend changes.

### Category B: Missing backend routes (frontend calls endpoints that don't exist anywhere)

| # | Website calls | Used by | Status |
|---|---|---|---|
| B1 | `GET /api/coaches/dashboard` | `coach/index.tsx:62` | No backend route at all |
| B2 | `GET /api/admin/stores/pending` | `admin/approvals.tsx:355,815` | No admin store moderation endpoints |
| B3 | `GET /api/admin/stores/:id/details` | `admin/approvals.tsx:393,929` | — |
| B4 | `POST /api/admin/stores/:id/approve` | `admin/approvals.tsx:606` | — |
| B5 | `POST /api/admin/stores/:id/reject` | `admin/approvals.tsx:702` | — |
| B6 | `GET /api/admin/shop/analytics` | `admin/shop.tsx:98` | No admin shop endpoints |
| B7 | `GET /api/admin/shop/stores/:id` | `admin/shop.tsx:116` | — |
| B8 | `GET /api/bookings` (admin list) | `admin/bookings.tsx:63` | Backend `booking.routes.js` has no admin list |
| B9 | `PUT /api/bookings/:id` (admin update) | `admin/bookings.tsx:106` | — |
| B10 | `GET /api/delivery/available` | `admin/approvals.tsx:425,868` | Backend mount is `/api/deliveries` not `/api/delivery`, and no `/available` route |
| B11 | `GET /api/tournaments/my` | `utils/api.ts:153` | Backend has list+search but no "mine" |
| B12 | `GET /api/teams/search` | `utils/api.ts:301` | Backend has list but no `/search` |

**Fix:** Add new Express routes + thin controller methods in local backend code. Won't deploy; user will sync to Render on their own schedule.

### Category C: Backend routers wired in code but not mounted in app.js

| # | Router file | Mount expected | Status |
|---|---|---|---|
| C1 | `src/routes/invite.routes.js` | `/api/invites` | Not in `app.js`. `invite.controller.js` and `chatRoom.model.js` and `invite.model.js` all exist but unreachable |

**Fix:** Add the `app.use(...)` line in `backend/src/app.js`.

### Category D: Website TODO stubs with no API call wired

| # | Page | TODO | What it needs |
|---|---|---|---|
| D1 | `admin/commissions.tsx` | "Implement API call to save commission rates" | New backend endpoint(s) + wire |
| D2 | `admin/reports.tsx` | "Implement API call to generate report" + export | New backend endpoint + CSV download |
| D3 | `admin/security.tsx` | "Fetch activity logs from API" + "Save security settings" | Two new endpoints + wire |
| D4 | `admin/settings.tsx` | "Implement API call to save settings" | New endpoint + wire |
| D5 | `store/reviews.tsx` | "placeholder since reviews API might not exist" | Reuse existing `/api/reviews?storeId=...` filter |

**Fix:** Add minimal backend endpoints (CRUD on a new `PlatformSettings`, `AdminLog`, `CommissionConfig` collection — or reuse existing) and wire frontend.

### Category E: Hardcoded content

| # | Page | Content | Approach |
|---|---|---|---|
| E1 | `pages/index.tsx` lines 39-53 | "50K+ Players, 2K+ Coaches, 500+ Stores, 1K+ Delivery" | Either add `GET /api/stats/public` aggregator OR drop the stats block |

## Out of Scope (Per User)

- **Security:** Firebase key + Mongo creds in `backend/.env`, open CORS, hardcoded Google Maps key in mobile app, weak rate limit. **The user said they'll handle credential rotation themselves.** I will NOT touch `.env` files or modify keys.
- **Render deployment:** Local code edits only. The user pushes when ready.
- **Mobile app:** Not in this round. Will be a separate spec if requested.
- **UI redesign:** Only obvious-broken UI fixes (empty gray boxes, non-functional download buttons) at the end, optional batch.

## Approach — Batched Execution

Each batch is independently reviewable. After each batch we run a smoke check (`npm run build` for website, `node src/index.js` for backend), commit, and only then move to the next batch. User can stop or re-prioritize between any two batches.

### Batch 1 — Path renames (Cat A) — Frontend only
**Risk:** Low. String replacements with backend-confirmed paths.
**Files touched:** ~10 files under `website/src/pages/` and `website/src/utils/api.ts`.
**Verification:** Search for the old paths post-fix to confirm none remain; load each affected page in `npm run dev`.

### Batch 2 — Mount missing routes (Cat C) — Backend only
**Risk:** Very low. One-line addition in `backend/src/app.js`.
**Verification:** `node -e "..."` to import app and assert `/api/invites` is in the route stack.

### Batch 3 — Add missing endpoints (Cat B) — Backend + minor frontend tweaks
**Risk:** Medium. Real new code (controllers + routes + minor model additions).
**Approach:** Implement endpoints as thin Mongoose queries reusing existing models (`Store`, `Coach`, `Booking`, `Delivery`, `Tournament`, `Team`). For admin moderation (B2-B5), reuse `User.status` field rather than creating a new approval flow.
**Verification:** Each new endpoint gets a tiny smoke test via `curl` (manual) and a route presence check. Full Jest tests deferred (we don't have time for full TDD on 12 endpoints; can be added as Batch 7 if user wants).

### Batch 4 — Wire TODO stubs (Cat D) — Backend + frontend
**Risk:** Medium-high. Requires creating 3 new mini-features (commissions config, reports gen, admin logs/settings).
**Approach:** Add a single new `PlatformConfig` Mongoose model storing JSON blobs keyed by section ("commissions", "security", "settings"). Single CRUD endpoint set. Reports = aggregate from existing collections, return JSON; CSV export client-side.

### Batch 5 — Replace hardcoded stats (Cat E) — Backend + frontend
**Risk:** Low. New `GET /api/stats/public` returning `{ players, coaches, stores, deliveryPartners }` aggregated from `User.countDocuments({role: ...})`.

### Batch 6 (optional) — Targeted UI improvements
**Risk:** Low. Per-page UI fixes only after wiring is done. Will propose specific changes for user approval per page.

## Trade-offs You Should Know About

1. **No tests in this work.** This is the biggest risk. Adding ~12 backend endpoints without Jest tests means we're trusting smoke checks. If you want test-driven development (the superpowers default), say so and expect ~3x the time. Recommendation: do it untested now, add tests as a follow-up sprint.

2. **"Approval" flow for stores (B2-B5) is unspecified.** I'll implement the simplest version: `User.status` flips between `pending|active|rejected`. If you have a more elaborate flow in mind (multi-step, with separate KYC/business verification fields), please describe before Batch 3.

3. **CMS/banner admin path mismatch (A5-A7) — frontend uses `/api/admin/banners`.** Two ways to fix:
   - **(a) Rename frontend** to call `/api/banners/all`, `/api/banners` (admin guard already on those routes). Cleaner backend.
   - **(b) Add aliases** `/api/admin/banners*` → same controllers. Matches frontend convention with `/api/admin/*` style.
   I recommend (a). Picking (b) means more route maintenance.

4. **Categories D1-D4 may need product input.** Admin settings/commissions are config blobs — what fields exactly? I'll propose a minimal schema; you can iterate.

5. **`GET /api/auth/profile` (A11)** is called by `utils/api.ts:129` but `getMe` at `/api/auth/me` already covers it. Likely just delete the dead `profile()` method instead of renaming.

## Risks

- **Render backend drift:** Local backend will have new endpoints that production doesn't. Pages calling new endpoints will fail in prod until user redeploys. **Mitigation:** clear `git commit` boundary per batch, plus a `DEPLOYMENT_NOTES.md` updated each batch listing what needs redeploying.
- **Schema additions:** Batch 4 introduces `PlatformConfig` collection. Empty by default — no migration needed but admin pages will show empty state on first load until settings are saved.
- **Test debt:** We're not writing tests. Surface area grows by ~12 endpoints. Future bugs will be harder to catch.

## Decisions Confirmed (2026-05-24)

1. **Batch order:** 1 → 2 → 3 → 4 → 5 → (maybe 6). Approved.
2. **Banner paths (trade-off #3):** Option (a) — rename frontend to call `/api/banners` and `/api/banners/all`.
3. **Tests (trade-off #1):** Skip tests, ship fast. Smoke check + manual curl per endpoint.
4. **Batch 4 schema:** Claude proposes minimal `PlatformConfig` schema; user iterates after.
5. **Store approval (B2-B5):** Simple `User.status` flip (`pending` ↔ `active` ↔ `rejected`) with admin notes field. No separate ApprovalRequest model.

Smoke checks per batch: `cd website && npm run build` for frontend, `cd backend && node -e "require('./src/app')"` for backend. Commit per batch with a `[batch-N]` prefix.
