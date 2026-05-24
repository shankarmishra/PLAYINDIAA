# PlayIndia seed scripts

## `seed.js`

Idempotent MongoDB seed for the PlayIndia backend. Populates the database with
realistic Indian sports data so dashboards, listings, and the website show
meaningful content immediately after a fresh install.

### Quick start

```bash
# default: seed local Mongo at mongodb://localhost:27017/playindia-seed
npm run seed

# wipe seeded collections first, then re-seed
npm run seed:reset

# seed the Atlas DB referenced by MONGODB_URI in .env
# (5-second confirmation delay; press Ctrl+C to abort)
npm run seed:atlas
```

Or run the script directly:

```bash
node scripts/seed.js                    # local, upsert
node scripts/seed.js --reset            # local, drop + seed
node scripts/seed.js --target=atlas     # Atlas (uses MONGODB_URI)
node scripts/seed.js --target=atlas --yes   # skip the 5s safety pause
```

### Safety guarantees

1. **Default target is LOCAL.** The script will never touch Atlas unless you
   explicitly pass `--target=atlas`. The local default is
   `mongodb://localhost:27017/playindia-seed` so even a "wrong" run cannot
   corrupt the real `teamup` DB.
2. **Atlas runs print a warning and wait 5 seconds** before doing anything so
   you have time to abort with Ctrl+C.
3. **Idempotent by default.** Every document is upserted by a deterministic
   `_id`, so re-running the script does not create duplicates. Use `--reset`
   to drop seeded collections first.
4. **Passwords are bcrypt-hashed** at cost factor 12 — the same cost the
   real auth flow uses. No plaintext passwords end up in the DB.
5. **Connection timeout is 5s.** If local Mongo isn't running the script
   exits with a clear message instead of hanging.

### What gets seeded

| Collection         | Count | Notes |
| ------------------ | ----- | ----- |
| `admins`           | 1     | `admin@playindia.com` / `Admin@2026` (super_admin) |
| `users`            | 56    | 1 admin + 40 players + 10 coaches + 5 sellers + 4 delivery |
| `coaches`          | 10    | cricket(4), badminton(2), football(2), tennis(1), pickleball(1) |
| `stores`           | 5     | Mumbai (4) + Pune (1), each with GST and bank details |
| `products`         | 40    | 8 per store, real cricket/football/badminton/tennis/gym gear |
| `deliveries`       | 4     | Mumbai delivery partners with bikes |
| `tournaments`      | 5     | Marine Lines T20, Andheri 5-a-side, Khar Badminton, etc. |
| `bookings`         | 15    | Coach bookings, mix of pending/confirmed/completed |
| `orders`           | 12    | Product orders, mix of statuses |
| `reviews`          | 20    | Reviews on coaches, stores, tournaments |
| `banners`          | 3     | Tournament promo, equipment offer, coach onboarding |
| `platformconfigs`  | 3     | commissions, settings, security |

**Total: ~172 documents.**

### Login credentials (seeded)

All seeded users (except admin) share the password `Player@2026`.

| Role     | Email pattern                    | Password      |
| -------- | -------------------------------- | ------------- |
| Admin    | `admin@playindia.com`            | `Admin@2026`  |
| Player   | `player1@playindia.test` ... `player40@playindia.test`     | `Player@2026` |
| Coach    | `coach1@playindia.test`  ... `coach10@playindia.test`       | `Player@2026` |
| Seller   | `seller1@playindia.test` ... `seller5@playindia.test`       | `Player@2026` |
| Delivery | `delivery1@playindia.test` ... `delivery4@playindia.test`   | `Player@2026` |

### Data realism

- Indian names (mix of Hindu/Muslim/Christian, north/south/west).
- Mumbai-centric (Bandra/Andheri/Khar/Powai), with Pune/Bengaluru/Delhi
  representation.
- Real product catalogue (Kookaburra, SG, Yonex, Adidas, Nivia, Wilson, etc.)
  with believable INR prices.
- Coach bios in Hinglish.
- Tournament venues are real Mumbai grounds (Marine Lines Maidan, Shivaji
  Park, Khar Gymkhana, MIG Club Bandra, Andheri Sports Complex).
- Honest scale — small launch numbers, not vanity-inflated.

### Notes on schema quirks

- **No `Venue` model exists** in the codebase, so venues are embedded in
  tournament documents (`location.venue`) instead of getting their own
  collection.
- **`kabaddi` is not in the `Tournament.category` enum** (the enum is
  `cricket / football / badminton / tennis / basketball / volleyball /
  table-tennis / chess / carrom`), so the "Shivaji Park Kabaddi Friendly"
  tournament is seeded under `volleyball` to satisfy validation while
  keeping the name realistic.
- The script writes to both `Admin` (collection used by the admin auth
  flow) **and** a `User` row with `role: 'admin'` so endpoints that check
  the `User` model also see an admin account.
- Passwords are hashed manually because `updateOne(..., { upsert: true })`
  bypasses the User model's `pre('save')` bcrypt hook.

### Extending the script

To add more entity types, follow the existing pattern:

1. Read the actual schema in `src/models/<name>.model.js`.
2. Add a deterministic `_id` helper near the top.
3. Write a `seedXxx()` function that returns the row count.
4. Call it from `main()` and add to the summary.
