# Deployment notes — what to push & when

This session made changes locally only. The deployed Render backend
(`playindia-3.onrender.com`) does NOT yet have any of the backend work
listed below. Until you redeploy, the website will keep hitting the
old backend and some of the new admin / coach / tournament pages will
fail with 404s.

## Backend changes that need a Render redeploy

Push `main` to your Render-watched branch (or trigger a manual deploy)
to pick up these commits:

| Commit | Effect |
|---|---|
| `c6736f3 fix(backend): mount missing /api/invites router` | Invites & 1-to-1 chat endpoints become reachable for the first time |
| `95c8dcb feat(backend): add missing admin/coach/tournament/team endpoints` | 12 new endpoints, see list below |
| `2593664 feat(stats): /api/stats/public` | Home page scoreboard switches from placeholder numbers to live counts |
| `d833fe7 feat(backend): platform-config, reports, security-logs endpoints` | Admin commissions / settings / security / reports pages can persist & read |

## New endpoints (verify after deploy with `curl https://playindia-3.onrender.com<path>` — should return 401, not 404)

```
GET  /api/invites
GET  /api/coaches/dashboard
GET  /api/tournaments/my
GET  /api/teams/search
GET  /api/admin/stores/pending
GET  /api/admin/stores/:storeId/details
POST /api/admin/stores/:storeId/approve
POST /api/admin/stores/:storeId/reject
GET  /api/admin/shop/analytics
GET  /api/admin/shop/stores/:storeId
GET  /api/admin/bookings
PUT  /api/admin/bookings/:bookingId
GET  /api/admin/delivery/available
GET  /api/admin/config/:key
PUT  /api/admin/config/:key
GET  /api/admin/reports/generate
GET  /api/admin/security/logs
GET  /api/stats/public
```

## Frontend changes (already live whenever the website is deployed)

| Commit | Effect |
|---|---|
| `9153b29 fix(website): align frontend API paths with backend` | 11 URL renames in `website/src` — works against the deployed backend without changes |
| `96c8b4e feat(website): STADIUM design system` | New look across home + global layout |
| `f4859b9 feat(website): redesign login + register` | Auth pages |
| `76eb3b8 feat(website): admin shell + login + dashboard` | Admin entry surface |
| `f16cc24 feat(website): admin/users + orders + bookings` | Admin sub-pages (agent #1) |
| (more pending from the parallel UI agents) | Role dashboards, remaining admin sub-pages |

## Known still-broken until follow-up work

- `website/src/pages/store/register.tsx` line 375 does `PUT /api/stores/profile` against a relative URL. Next.js has no proxy at that path AND backend has no PUT endpoint for store profile. Either add a backend `PUT /api/stores/profile/me` or a Next.js proxy that forwards multipart to backend. Flagged in spec batch-1.
- `website/src/pages/admin/approvals.tsx` calls `${backendUrl}/api/delivery/available`. Backend exposes the same data at `/api/admin/delivery/available` — change the call.
- A handful of `utils/api.ts` shortcut methods reference endpoints that don’t exist anywhere: `/api/coaches/availability`, `/api/admin/users`, `/api/admin/dashboard`. These should be renamed or removed before someone uses them.

## Quick deploy checklist

1. `git push origin main`
2. Wait for Render build to finish (~3–5 min)
3. `curl -s https://playindia-3.onrender.com/api/stats/public | jq` — should return `{ success: true, data: {...} }`
4. Sign in to `/admin` on the live site — refresh; stat cards should now show real DB counts
5. Tail Render logs for any 500s from new endpoints
