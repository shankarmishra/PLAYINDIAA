import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /coaches — public landing for finding coaches.
   Cricket-coaching hero, cosmetic filter bar, 6 coach cards with KYC
   badges + Dicebear personas, a "why" section, a "become a coach" CTA.
   ========================================================================= */

type Coach = {
  name: string;
  sport: string;
  speciality: string;     // e.g. "Spin bowling"
  experience: number;     // years
  rate: number;           // ₹ per hour
  distance: string;       // e.g. "1.2 km"
  rating: number;         // e.g. 4.8
  reviews: number;
  area: string;           // e.g. "Bandra W"
  verified: boolean;
  bio: string;
  seed: string;           // Dicebear seed
  badges?: string[];
};

const COACHES: Coach[] = [
  {
    name: 'Vikram Joshi',
    sport: 'Cricket',
    speciality: 'Spin bowling · Right-arm leg',
    experience: 12,
    rate: 800,
    distance: '0.9 km',
    rating: 4.9,
    reviews: 187,
    area: 'Shivaji Park',
    verified: true,
    seed: 'Vikram',
    bio: 'Ranji probable. Coaches U-14 to U-19, weekend academy at Shivaji Park.',
    badges: ['Academy mode', 'Video review'],
  },
  {
    name: 'Sana Faridi',
    sport: 'Badminton',
    speciality: 'Singles · Net play',
    experience: 8,
    rate: 650,
    distance: '1.4 km',
    rating: 4.8,
    reviews: 102,
    area: 'MIG Club Bandra',
    verified: true,
    seed: 'Sana',
    bio: 'Ex-state champion. Drills focused on footwork and deception. Open after 5 PM.',
    badges: ['Junior pathway'],
  },
  {
    name: 'Imran Khan',
    sport: 'Football',
    speciality: 'Defending · Backline org',
    experience: 14,
    rate: 900,
    distance: '2.1 km',
    rating: 4.8,
    reviews: 213,
    area: 'Cooperage',
    verified: true,
    seed: 'Imran',
    bio: 'Played I-League. Trains backlines for college teams + 7-a-side squads.',
    badges: ['Team sessions', 'Match analysis'],
  },
  {
    name: 'Mehek Iyer',
    sport: 'Tennis',
    speciality: 'Baseline · Topspin',
    experience: 6,
    rate: 1100,
    distance: '1.9 km',
    rating: 4.7,
    reviews: 64,
    area: 'Khar Gymkhana',
    verified: true,
    seed: 'Mehek',
    bio: 'PTR certified. Adult improvers welcome, juniors only by referral.',
    badges: ['Adults', 'PTR cert'],
  },
  {
    name: 'Rohit Kamble',
    sport: 'Kabaddi',
    speciality: 'Raiding · Toe-touches',
    experience: 9,
    rate: 500,
    distance: '3.2 km',
    rating: 4.9,
    reviews: 78,
    area: 'Mahalakshmi Maidan',
    verified: true,
    seed: 'Rohit',
    bio: 'Pro Kabaddi feeder pool coach. Weekend mat sessions, condition-then-skill.',
    badges: ['Group of 6+'],
  },
  {
    name: 'Diya Krishnan',
    sport: 'Pickleball',
    speciality: 'Doubles · Third shot drop',
    experience: 4,
    rate: 750,
    distance: '3.4 km',
    rating: 4.8,
    reviews: 39,
    area: 'Khar Gymkhana',
    verified: true,
    seed: 'Diya',
    bio: 'India-level player. Doubles strategy + drilling. ₹200 court split, no scenes.',
    badges: ['Doubles focus'],
  },
];

const SPORT_FILTER = ['All sports', 'Cricket', 'Football', 'Badminton', 'Tennis', 'Kabaddi', 'Pickleball'];
const LOCATION_FILTER = ['Within 2 km', '2 — 5 km', '5 — 10 km', 'Anywhere in Mumbai'];
const PRICE_FILTER = ['Under ₹500', '₹500 — 800', '₹800 — 1,200', '₹1,200 +'];

const WHY = [
  {
    kicker: 'W-01',
    title: 'KYC-verified, every face',
    body: 'Every coach completes Aadhaar + selfie + 2 reference calls. Trust badge for life — pulled the moment trust breaks.',
  },
  {
    kicker: 'W-02',
    title: 'Reviews tied to bookings',
    body: 'Only players who paid for a session can leave a star. No bot armies, no five-star carpet bombing. Honest signal only.',
  },
  {
    kicker: 'W-03',
    title: 'Transparent pricing',
    body: 'Per-hour rate is the rate. No platform mark-up, no fake "academy" surcharge. Cancellation policy in plain English.',
  },
  {
    kicker: 'W-04',
    title: 'Video intros up front',
    body: 'Before you book, watch a 30-second clip of the coach in action. See their drill style. Vibe matters as much as CV.',
  },
];

const CoachesPage: React.FC = () => {
  const [sport, setSport] = useState('All sports');
  const [loc, setLoc] = useState('Within 2 km');
  const [price, setPrice] = useState('₹500 — 800');

  const list = useMemo(() => {
    if (sport === 'All sports') return COACHES;
    return COACHES.filter((c) => c.sport === sport);
  }, [sport]);

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Coaches — PlayIndia</title>
        <meta
          name="description"
          content="KYC-verified coaches across Mumbai — cricket, football, badminton, tennis, kabaddi, pickleball. Honest reviews, transparent rates, first session free."
        />
      </Head>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-base/80 via-base/90 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="grain absolute inset-0" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-14 lg:pb-20">
          <div className="flex items-center justify-between mb-10 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
            <span className="chip">
              <span className="chip-dot" />
              {COACHES.length} verified coaches in your 5 km
            </span>
            <span className="hidden md:inline-flex items-center gap-3">
              <span>Avg booking · 47 mins</span>
              <span className="opacity-30">·</span>
              <span>Mumbai live</span>
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-[10.5rem] leading-[0.82] rise-in">
              Coach dhoond.
              <br />
              <span className="text-saffron">Pehla session</span>
              <br />
              free hai.
            </h1>
            <p className="lg:col-span-4 text-floodlight/85 text-lg leading-relaxed self-end rise-in" style={{ animationDelay: '.15s' }}>
              KYC-verified. Reviews tied to real bookings. Pay by the hour, cancel honestly.
              Pehla session full refund mile aagar coach se vibe na ho — no questions, no hassle.
            </p>
          </div>

          {/* Filter bar — cosmetic */}
          <div className="mt-12 card p-4 lg:p-5 rise-in" style={{ animationDelay: '.3s' }}>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">/ what are you looking for?</div>
            <div className="grid md:grid-cols-3 gap-3">
              <FilterDropdown label="Sport"     value={sport} options={SPORT_FILTER}    onChange={setSport} />
              <FilterDropdown label="Location"  value={loc}   options={LOCATION_FILTER} onChange={setLoc} />
              <FilterDropdown label="Per hour"  value={price} options={PRICE_FILTER}    onChange={setPrice} />
            </div>
            <div className="mt-4 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-muted">
                <span className="text-floodlight font-mono tnum">{list.length}</span> coaches match · <span className="text-floodlight">{loc.toLowerCase()}</span> · <span className="text-floodlight">{price}</span>
              </div>
              <Link href="/register" className="btn-lime !py-2.5 !px-4 !text-xs">
                Book a session
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── COACH GRID ──────────────────────────────────────────────────── */}
      <section className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-24">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                / verified roster
              </div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl">
                Coaches near
                <br />
                <span className="text-saffron">Bandra W</span>.
              </h2>
            </div>
            <p className="text-floodlight/75 text-base max-w-md">
              Sort by sport, by distance, by rate. Each profile shows their drill style, their KYC
              status, and the last 3 reviews from players who actually booked them.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {list.map((c, i) => (
              <CoachCard key={c.name} c={c} idx={i} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="text-muted font-mono uppercase tracking-[0.16em]">
              {list.length} of {COACHES.length} verified · refreshed every 12 min
            </div>
            <Link href="/find-players" className="link-athletic text-floodlight">
              Find playing mates instead →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY OUR COACHES ─────────────────────────────────────────────── */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ why ours</div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl">
                Why our coaches
                <br />
                actually <span className="text-saffron">coach</span>.
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              Anyone can post a profile. Not everyone can hold a session at 6 AM in monsoon and
              still get a 4.8★ from a 10-year-old. PlayIndia&apos;s filter is the second kind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {WHY.map((w) => (
              <div key={w.kicker} className="bg-surface p-7 lg:p-9 hover:bg-surface-2 transition-colors">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{w.kicker}</span>
                  <svg viewBox="0 0 32 32" className="w-7 h-7 text-saffron" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M16 4l11 5v8c0 7-5 11-11 12-6-1-11-5-11-12V9l11-5Z" />
                    <path d="M11 16l4 4 7-8" />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-floodlight text-3xl leading-tight">{w.title}</h3>
                <p className="mt-3 text-floodlight/70 text-[15px] leading-relaxed max-w-md">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BECOME A COACH ──────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-base via-base/85 to-base/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ for coaches</div>
            <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.86]">
              Coach ho?
              <br />
              <span className="text-saffron">Dugout khol.</span>
            </h2>
            <p className="mt-6 text-floodlight/85 text-lg leading-relaxed max-w-xl">
              Academy mode, batch attendance, parent updates, video review, monthly payouts —
              one dashboard. PlayIndia takes 10% on player bookings; nothing on your academy fees.
              Discover-only or full-service — your call.
            </p>

            <ul className="mt-7 grid sm:grid-cols-2 gap-3 max-w-lg">
              {[
                'Self-service availability calendar',
                'Auto-payouts every Monday',
                'KYC + face match · once · free',
                'Parent dashboard for juniors',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-floodlight">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-saffron flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/register/coach" className="btn-lime !py-4 !px-7">
                Become a coach
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
              <Link href="/features" className="btn-ghost !py-4 !px-7">
                See coach features
              </Link>
            </div>
          </div>

          {/* Coach earnings card */}
          <div className="lg:col-span-5">
            <div className="card p-6 lg:p-7 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-lime/15 blur-3xl rounded-full" />
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">
                / coach · weekly settlement preview
              </div>
              <div className="space-y-3">
                {[
                  { l: 'Mon · 4 sessions · Cricket',  v: '₹ 3,200' },
                  { l: 'Tue · Academy batch · U-14',  v: '₹ 6,000' },
                  { l: 'Wed · 2 sessions · adults',   v: '₹ 1,800' },
                  { l: 'Fri · 5 sessions · Cricket',  v: '₹ 4,000' },
                  { l: 'Sun · Academy batch · U-16',  v: '₹ 6,000' },
                ].map((r) => (
                  <div key={r.l} className="flex items-center justify-between text-sm">
                    <span className="text-floodlight/85">{r.l}</span>
                    <span className="font-mono tnum text-floodlight">{r.v}</span>
                  </div>
                ))}
                <div className="h-px bg-line my-3" />
                <div className="flex items-end justify-between">
                  <span className="text-floodlight font-display text-lg uppercase">Net payout</span>
                  <span className="font-display text-saffron tnum text-3xl lg:text-4xl">₹ 18,900</span>
                </div>
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                Monday 9 AM IST · direct to bank
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ─────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-36 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-5">/ practice begins</div>
          <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.9]">
            Apna coach
            <br />
            <span className="text-saffron">aaj milta hai.</span>
          </h2>
          <p className="mt-8 text-floodlight/80 text-lg max-w-xl mx-auto">
            Pehla session free. Vibe na lage to refund. Ground floor pricing, top floor coaching.
          </p>
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Book a coach
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link href="/register/coach" className="btn-ghost !py-4 !px-7">
              Become a coach
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Filter dropdown (cosmetic, native select styled) ────────────────── */

const FilterDropdown: React.FC<{
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}> = ({ label, value, options, onChange }) => (
  <label className="block">
    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted block mb-1.5">{label}</span>
    <span className="relative block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none bg-base border border-line rounded-lg pl-3 pr-9 py-2.5 text-sm text-floodlight focus:border-lime focus:outline-none transition-colors"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-base">{o}</option>
        ))}
      </select>
      <svg
        viewBox="0 0 24 24"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  </label>
);

/* ── Coach card ──────────────────────────────────────────────────────── */

const CoachCard: React.FC<{ c: Coach; idx: number }> = ({ c, idx }) => (
  <article
    className="card p-5 lg:p-6 flex flex-col group"
    style={{ animation: `rise-in .7s cubic-bezier(.16,.84,.3,1) ${0.05 + idx * 0.06}s both` }}
  >
    <div className="flex items-start gap-4">
      <div className="relative flex-shrink-0">
        <img
          src={`https://api.dicebear.com/9.x/personas/svg?seed=${c.seed}&backgroundColor=1c2238`}
          alt={c.name}
          loading="lazy"
          className="w-16 h-16 rounded-2xl border border-line bg-surface-2"
        />
        {c.verified && (
          <span
            className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-lime border-2 border-base flex items-center justify-center"
            title="KYC verified"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-base" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="m5 12 5 5 9-11" />
            </svg>
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-floodlight text-xl leading-tight truncate">{c.name}</h3>
          <span className="inline-flex items-center gap-1 text-floodlight font-mono text-sm tnum flex-shrink-0">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-saffron" fill="currentColor">
              <path d="M12 2 14.9 8.6 22 9.3l-5.4 4.7 1.7 7L12 17.3 5.7 21l1.7-7L2 9.3l7.1-.7L12 2Z" />
            </svg>
            {c.rating.toFixed(1)}
            <span className="text-muted text-xs">({c.reviews})</span>
          </span>
        </div>
        <div className="mt-0.5 text-[11px] font-mono uppercase tracking-[0.16em] text-saffron">
          {c.sport} · {c.speciality}
        </div>
        <div className="mt-1 text-xs text-muted">
          {c.area} · {c.distance} away
        </div>
      </div>
    </div>

    <p className="mt-4 text-floodlight/75 text-sm leading-relaxed">
      {c.bio}
    </p>

    {c.badges && (
      <div className="mt-3 flex flex-wrap gap-1.5">
        {c.badges.map((b) => (
          <span key={b} className="px-2 py-0.5 rounded-full bg-base border border-line text-[10px] font-mono uppercase tracking-[0.12em] text-muted">
            {b}
          </span>
        ))}
      </div>
    )}

    <div className="mt-5 pt-4 border-t border-line flex items-end justify-between">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Per hour</div>
        <div className="font-display tnum text-floodlight text-2xl leading-none mt-1">
          ₹ {c.rate.toLocaleString('en-IN')}
        </div>
        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted mt-1">
          {c.experience} yrs experience
        </div>
      </div>
      <Link
        href="/register"
        className="btn-lime !py-2 !px-3.5 !text-[11px]"
      >
        Book session
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </Link>
    </div>
  </article>
);

export default CoachesPage;
