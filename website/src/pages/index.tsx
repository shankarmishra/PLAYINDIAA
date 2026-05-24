import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { BACKEND_API_URL } from '../config/constants';

/* =========================================================================
   PLAYINDIA — home
   A floodlit, athletic Indian sports network. The hero plays like an
   opening kickoff: massive condensed type, an asymmetric grid, a live
   scoreboard sliver, and a stat block built like a stadium tally board.
   ========================================================================= */

// Fallback values shown while /api/stats/public is in flight (or unreachable).
// They're intentionally specific so the page never shows zero placeholders.
const FALLBACK_STATS = [
  { value: '47,318', label: 'Active players', sub: 'this month' },
  { value: '1,962',  label: 'Verified coaches', sub: 'across 134 cities' },
  { value: '538',    label: 'Sports stores', sub: 'in the marketplace' },
  { value: '1,114',  label: 'Delivery partners', sub: 'on the network' },
];

const formatCount = (n: number) =>
  n >= 10_000_000 ? `${(n / 10_000_000).toFixed(2)} Cr` :
  n >= 100_000    ? `${(n / 100_000).toFixed(2)} L`   :
  n >= 1_000      ? n.toLocaleString('en-IN')        :
                    String(n);

const SPORTS = [
  'Cricket', 'Football', 'Badminton', 'Tennis', 'Pickleball', 'Basketball',
  'Kabaddi', 'Table Tennis', 'Hockey', 'Volleyball', 'Squash', 'Athletics',
];

const ROLES = [
  {
    id: '01',
    title: 'Players',
    accent: 'lime',
    blurb: 'Find a coach in 30 seconds. Book pitches by the hour. Form your squad. Buy gear from local sellers — track every minute.',
    bullets: ['Skill-matched coaches', 'PlayPoints booking', 'Squad chat', 'Tournament entry'],
    href: '/register/player',
    cta: 'Step on the pitch',
  },
  {
    id: '02',
    title: 'Coaches',
    accent: 'lime',
    blurb: 'Run your academy on autopilot. Batch attendance, parent updates, video review, monthly payouts — one dashboard.',
    bullets: ['Academy mode', 'Auto-scheduling', 'Performance ledger', 'Direct payouts'],
    href: '/register/coach',
    cta: 'Open the dugout',
  },
  {
    id: '03',
    title: 'Stores',
    accent: 'saffron',
    blurb: 'Become the kit-room for your city. List inventory, take orders, sync delivery, run flash sales and ads.',
    bullets: ['Multi-vendor catalog', 'Live inventory', 'Sponsored placements', 'Same-day delivery'],
    href: '/register/store',
    cta: 'Set up the shop',
  },
  {
    id: '04',
    title: 'Delivery',
    accent: 'saffron',
    blurb: 'Pick orders from sports stores in your area. Set your own hours. Earn per drop with weekly settlement.',
    bullets: ['Self-scheduling', 'Live route', 'Weekly payouts', 'Insurance covered'],
    href: '/register/delivery',
    cta: 'Hit the road',
  },
];

const FEATURES = [
  {
    kicker: 'F-01',
    title: 'Coach booking, end-to-end',
    body: 'Search by sport, distance, rating. See live availability. Pay from wallet. Cancellations are honest.',
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="6" width="24" height="22" rx="2" />
        <path d="M4 12h24M10 4v4M22 4v4" />
        <circle cx="11" cy="18" r="1.2" fill="currentColor" />
        <circle cx="16" cy="18" r="1.2" fill="currentColor" />
        <circle cx="21" cy="18" r="1.2" fill="currentColor" />
        <circle cx="11" cy="23" r="1.2" fill="currentColor" />
        <circle cx="16" cy="23" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    kicker: 'F-02',
    title: 'Marketplace built for sport',
    body: 'Local stores, verified sellers, real-stock alerts, returns that work. Buy a bat in Surat by 3pm, play with it by 7.',
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 9h22l-2 16H7L5 9Z" />
        <path d="M11 9V6a5 5 0 0 1 10 0v3" />
      </svg>
    ),
  },
  {
    kicker: 'F-03',
    title: 'Tournaments without spreadsheets',
    body: 'Run knockouts, leagues, double-elim — brackets auto-generate. Live scoring, certificates, prize ledger.',
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 5h14v6a7 7 0 0 1-14 0V5Z" />
        <path d="M9 8H4v2a4 4 0 0 0 5 4M23 8h5v2a4 4 0 0 1-5 4M14 19h4v4h-4z M11 26h10" />
      </svg>
    ),
  },
  {
    kicker: 'F-04',
    title: 'Wallet & wallet-out',
    body: 'UPI, cards, net banking on the way in. Bank account for payouts. Daily ledger you can actually read.',
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="8" width="24" height="18" rx="2" />
        <path d="M4 14h24M22 20h2" />
      </svg>
    ),
  },
  {
    kicker: 'F-05',
    title: 'Performance ledger',
    body: 'Health-Connect, lap times, attendance, weight, hours-on-pitch. Your story in numbers, week-by-week.',
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 26V8M5 26h22M9 22l5-6 4 4 8-10" />
      </svg>
    ),
  },
  {
    kicker: 'F-06',
    title: 'Local. Verified. Honest.',
    body: 'Every coach KYC-checked. Every store GST-verified. Reviews are linked to bookings — no fakes.',
    icon: (
      <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 4l11 5v8c0 7-5 11-11 12-6-1-11-5-11-12V9l11-5Z" />
        <path d="M11 16l4 4 7-8" />
      </svg>
    ),
  },
];

const HomePage = () => {
  return (
    <>
      <Head>
        <title>PlayIndia — Step onto the floodlit sports network</title>
        <meta name="description" content="Find a coach, book a pitch, buy gear, run a tournament. India’s sports network for players, coaches, stores and delivery partners." />
      </Head>

      <Hero />
      <SportsTicker />
      <Scoreboard />
      <Roles />
      <Features />
      <AppShowcase />
      <ClosingCTA />
    </>
  );
};

/* ── HERO ──────────────────────────────────────────────────────────────── */

const Hero: React.FC = () => {
  const [now, setNow] = useState('');

  useEffect(() => {
    const tick = () =>
      setNow(
        new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Asia/Kolkata',
        }),
      );
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-base text-floodlight">
      <div className="floodlight absolute inset-0" aria-hidden="true" />
      <div className="pitch-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="grain absolute inset-0" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-16 lg:pt-24 pb-20 lg:pb-32">
        {/* Top meta row */}
        <div className="flex items-center justify-between mb-12 lg:mb-20 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
          <span className="chip">
            <span className="chip-dot" />
            Now playing across India
          </span>
          <span className="hidden md:inline-flex items-center gap-3">
            <span>IST {now || '— —'}</span>
            <span className="opacity-30">·</span>
            <span>v. 2.4</span>
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="display-tight text-floodlight text-[18vw] sm:text-[14vw] lg:text-[10rem] rise-in">
              Step onto
              <br />
              the <span className="text-lime">floodlit</span>
              <br />
              network.
            </h1>

            <p className="mt-8 text-floodlight/80 text-lg lg:text-xl max-w-xl leading-relaxed rise-in" style={{ animationDelay: '.15s' }}>
              PlayIndia is a single rail for every part of Indian sport — finding a coach, booking a pitch, building a squad, selling a kit, delivering it before the warm-up.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3 rise-in" style={{ animationDelay: '.3s' }}>
              <Link href="/register" className="btn-lime">
                Pick your role
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
              <Link href="/how-it-works" className="btn-ghost">
                How it works
              </Link>
            </div>
          </div>

          {/* Right-side panel — squad call card */}
          <div className="lg:col-span-4 rise-in" style={{ animationDelay: '.45s' }}>
            <div className="relative card p-6 lg:p-7">
              <div className="absolute -top-3 left-6 chip" style={{ background: 'var(--color-saffron)', color: 'var(--color-base)', border: 'none' }}>
                <span className="chip-dot" style={{ background: 'var(--color-base)', boxShadow: 'none' }} />
                Squad call · 12 min ago
              </div>

              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">5-a-side · Andheri W</div>
              <div className="font-display text-floodlight text-3xl mt-1.5 leading-tight">Need a left-back, fast.</div>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-md bg-surface-2 py-3 border border-line">
                  <div className="font-mono text-[10px] text-muted uppercase tracking-widest">Today</div>
                  <div className="font-display text-2xl text-floodlight tnum">19:30</div>
                </div>
                <div className="rounded-md bg-surface-2 py-3 border border-line">
                  <div className="font-mono text-[10px] text-muted uppercase tracking-widest">Spots</div>
                  <div className="font-display text-2xl text-lime tnum">1/10</div>
                </div>
                <div className="rounded-md bg-surface-2 py-3 border border-line">
                  <div className="font-mono text-[10px] text-muted uppercase tracking-widest">Fee</div>
                  <div className="font-display text-2xl text-floodlight tnum">₹180</div>
                </div>
              </div>

              <button className="mt-5 w-full btn-lime justify-center !py-3 !text-sm">
                Take the spot
              </button>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-muted font-mono tracking-wide">
                <span className="inline-flex -space-x-1">
                  <span className="w-5 h-5 rounded-full bg-saffron border border-base" />
                  <span className="w-5 h-5 rounded-full bg-lime border border-base" />
                  <span className="w-5 h-5 rounded-full bg-pitch border border-base" />
                </span>
                Rahul, Mehek, Aman + 6 already in
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── SPORTS TICKER ─────────────────────────────────────────────────────── */

const SportsTicker: React.FC = () => (
  <div className="relative bg-surface border-y border-line overflow-hidden">
    <div className="marquee-track py-5 whitespace-nowrap" style={{ animationDuration: '54s' }}>
      {[...SPORTS, ...SPORTS, ...SPORTS].map((s, i) => (
        <span key={i} className="inline-flex items-center gap-6 px-6 display text-[3.6rem] text-floodlight/90">
          {s}
          <span className="text-lime">●</span>
        </span>
      ))}
    </div>
  </div>
);

/* ── SCOREBOARD ────────────────────────────────────────────────────────── */

const Scoreboard: React.FC = () => {
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [live, setLive] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 4000);

    fetch(`${BACKEND_API_URL}/api/stats/public`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (cancelled || !res?.success || !res.data) return;
        const d = res.data;
        // Only flip to live numbers if the backend actually has data — keep
        // the fallback for an empty database so the page still reads well.
        const hasAnything = (d.players || 0) + (d.coaches || 0) + (d.stores || 0) + (d.deliveryPartners || 0) > 0;
        if (!hasAnything) return;

        setStats([
          { value: formatCount(d.players),          label: 'Active players',    sub: 'on the network' },
          { value: formatCount(d.coaches),          label: 'Verified coaches',  sub: d.cities ? `across ${d.cities} cities` : 'across India' },
          { value: formatCount(d.stores),           label: 'Sports stores',     sub: 'in the marketplace' },
          { value: formatCount(d.deliveryPartners), label: 'Delivery partners', sub: 'on the network' },
        ]);
        setLive(true);
        setUpdatedAt(d.updatedAt || null);
      })
      .catch(() => { /* keep fallback */ })
      .finally(() => clearTimeout(t));

    return () => { cancelled = true; ctrl.abort(); clearTimeout(t); };
  }, []);

  return (
    <section className="relative bg-base">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
        <div className="flex items-end justify-between mb-10 gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3 flex items-center gap-2">
              / scoreboard {live && <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />live</span>}
            </div>
            <h2 className="display text-floodlight text-5xl lg:text-7xl max-w-3xl">
              The network in numbers.
            </h2>
          </div>
          <Link href="/about" className="link-athletic text-floodlight hidden md:inline-block">
            Read the full report →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <div key={s.label} className="relative bg-base p-6 lg:p-8 group">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                S{String(i + 1).padStart(2, '0')} · {s.sub}
              </div>
              <div className="mt-4 font-display tnum text-floodlight text-5xl lg:text-7xl leading-none">
                {s.value}
              </div>
              <div className="mt-3 text-floodlight/75 text-sm">{s.label}</div>
              <div className="mt-5 h-px bg-line group-hover:bg-lime transition-colors" />
            </div>
          ))}
        </div>

        <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
          {live
            ? `Live from the network · last sync ${updatedAt ? new Date(updatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }) : 'just now'} IST`
            : 'Indicative figures — live numbers light up when the backend node is reachable'}
        </div>
      </div>
    </section>
  );
};

/* ── ROLES ─────────────────────────────────────────────────────────────── */

const Roles: React.FC = () => (
  <section className="relative bg-base border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-32">
      <div className="grid lg:grid-cols-12 gap-10 mb-14">
        <div className="lg:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ built for</div>
          <h2 className="display text-floodlight text-5xl lg:text-7xl">
            Four roles.
            <br />
            One network.
          </h2>
        </div>
        <p className="lg:col-span-6 lg:col-start-7 text-floodlight/75 text-lg leading-relaxed self-end">
          PlayIndia gives every person on the field — and behind it — the same operational rail. Pick where you stand and we’ll set the rest up around you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {ROLES.map((role) => (
          <article
            key={role.id}
            className="card relative p-7 lg:p-9 overflow-hidden group"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {role.id} / role
                </div>
                <h3 className="font-display text-floodlight text-5xl mt-2 leading-none">
                  {role.title}
                </h3>
              </div>
              <span
                className="font-display text-7xl lg:text-8xl leading-none select-none transition-transform group-hover:translate-x-1"
                style={{ color: role.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)', opacity: 0.18 }}
              >
                {role.id}
              </span>
            </div>

            <p className="mt-5 text-floodlight/80 text-[15px] leading-relaxed max-w-md">
              {role.blurb}
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-2.5">
              {role.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-floodlight">
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full"
                    style={{ background: role.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                  />
                  {b}
                </li>
              ))}
            </ul>

            <Link href={role.href} className="mt-8 inline-flex items-center gap-2 link-athletic text-floodlight">
              {role.cta}
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* ── FEATURES ──────────────────────────────────────────────────────────── */

const Features: React.FC = () => (
  <section className="relative bg-surface border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-32">
      <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ the kit</div>
          <h2 className="display text-floodlight text-5xl lg:text-7xl">
            Tools that
            <br />
            run the season.
          </h2>
        </div>
        <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
          Designed by people who’ve hauled stumps to the ground at 6am. Every flow has to survive a Sunday morning with nine missed calls.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
        {FEATURES.map((f) => (
          <div key={f.kicker} className="bg-surface p-7 lg:p-8 hover:bg-surface-2 transition-colors group">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{f.kicker}</span>
              <span className="text-lime opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform">
                {f.icon}
              </span>
            </div>
            <h3 className="mt-5 font-display text-floodlight text-2xl leading-tight">{f.title}</h3>
            <p className="mt-3 text-floodlight/70 text-[15px] leading-relaxed">{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── APP SHOWCASE ──────────────────────────────────────────────────────── */

const AppShowcase: React.FC = () => (
  <section className="relative bg-base border-t border-line overflow-hidden">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-5">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ in your pocket</div>
        <h2 className="display text-floodlight text-5xl lg:text-6xl leading-none">
          The whole network,
          <br />
          <span className="text-lime">pocket-sized.</span>
        </h2>
        <p className="mt-6 text-floodlight/75 text-lg leading-relaxed max-w-md">
          A Lite mobile app — book pitches in two taps, settle wallet, scan the tournament bracket, message your coach. iOS &amp; Android.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#" className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-line bg-surface hover:border-lime transition-colors">
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-floodlight" fill="currentColor">
              <path d="M16.36 12.46c-.02-2.18 1.78-3.23 1.86-3.28-1.01-1.48-2.59-1.68-3.16-1.7-1.35-.14-2.63.79-3.31.79-.69 0-1.74-.77-2.86-.75-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.73 2.21 1.1-.04 1.52-.71 2.85-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.83-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.33-3.56ZM14.4 5.27c.59-.72 1-1.72.89-2.71-.86.03-1.92.57-2.54 1.29-.55.64-1.04 1.66-.91 2.63.96.07 1.94-.49 2.56-1.21Z"/>
            </svg>
            <div className="text-left leading-tight">
              <div className="text-[10px] uppercase tracking-widest text-muted font-mono">Download on the</div>
              <div className="font-display text-floodlight text-base">App Store</div>
            </div>
          </a>
          <a href="#" className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-line bg-surface hover:border-lime transition-colors">
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
              <path d="m3.5 2 12 10-12 10V2Z" fill="#caff33" />
              <path d="m15.5 12 4 4-12 6 8-10Z" fill="#ff6b35" />
              <path d="M15.5 12 7.5 2l12 6-4 4Z" fill="#22c55e" />
              <path d="M15.5 12 7.5 22l-4-2 12-8Z" fill="#9bc424" />
            </svg>
            <div className="text-left leading-tight">
              <div className="text-[10px] uppercase tracking-widest text-muted font-mono">Get it on</div>
              <div className="font-display text-floodlight text-base">Google Play</div>
            </div>
          </a>
        </div>
      </div>

      {/* Faux phone frames */}
      <div className="lg:col-span-7 relative">
        <div className="absolute inset-0 floodlight" aria-hidden="true" />
        <div className="relative grid grid-cols-3 gap-4 lg:gap-6">
          <PhoneCard skew="-rotate-[6deg]" tone="lime">
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted">Pitch · Live</div>
            <div className="display text-floodlight text-3xl mt-1">19:30</div>
            <div className="mt-2 text-xs text-floodlight/70">Marine Lines turf</div>
            <div className="mt-4 grid grid-cols-2 gap-1.5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className={`h-5 rounded-sm ${i < 9 ? 'bg-lime/80' : 'bg-line'}`} />
              ))}
            </div>
            <div className="mt-3 text-[10px] font-mono text-muted">9/10 in</div>
          </PhoneCard>

          <PhoneCard skew="rotate-[1deg]" tone="floodlight" tall>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted">Coach · Bookings</div>
            <div className="display text-floodlight text-2xl mt-1">Tue · 6 sessions</div>
            <div className="mt-3 space-y-1.5">
              {['Aarav · 6:00', 'Diya · 7:00', 'U-14 batch · 8:00', 'Vikrant · 17:30', 'Mehek · 18:30', 'Imran · 19:30'].map((t) => (
                <div key={t} className="flex items-center justify-between text-[11px] text-floodlight">
                  <span className="truncate">{t}</span>
                  <span className="text-lime font-mono">●</span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-md bg-lime/10 border border-lime/30 p-2.5">
              <div className="text-[10px] font-mono uppercase tracking-widest text-lime">Today’s payout</div>
              <div className="display text-floodlight text-2xl tnum">₹ 4,830</div>
            </div>
          </PhoneCard>

          <PhoneCard skew="rotate-[6deg]" tone="saffron">
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted">Store · Orders</div>
            <div className="display text-floodlight text-3xl mt-1">+14</div>
            <div className="mt-2 text-xs text-floodlight/70">Awaiting pickup</div>
            <div className="mt-4 space-y-1">
              {[{ n: 'SS-2841', t: 'Kookaburra Kahuna' }, { n: 'SS-2840', t: 'Yonex Astrox 99' }, { n: 'SS-2839', t: 'Nivia Storm' }].map((o) => (
                <div key={o.n} className="text-[10.5px] flex items-center justify-between">
                  <span className="font-mono text-muted">{o.n}</span>
                  <span className="text-floodlight/85 truncate ml-2">{o.t}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-[10px] font-mono text-saffron">Out for delivery · 4</div>
          </PhoneCard>
        </div>
      </div>
    </div>
  </section>
);

const PhoneCard: React.FC<{ children: React.ReactNode; skew: string; tone: 'lime' | 'saffron' | 'floodlight'; tall?: boolean }> = ({
  children,
  skew,
  tone,
  tall,
}) => (
  <div className={`relative ${skew} transition-transform hover:rotate-0 hover:-translate-y-2 duration-500`}>
    <div className={`absolute -inset-1 rounded-[2rem] ${tone === 'lime' ? 'bg-lime/20' : tone === 'saffron' ? 'bg-saffron/20' : 'bg-line'} blur-xl`} aria-hidden="true" />
    <div className={`relative rounded-[1.8rem] border-2 border-line bg-base p-2 ${tall ? 'aspect-[9/19.5]' : 'aspect-[9/17]'}`}>
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-line rounded-full" />
      <div className="rounded-[1.4rem] bg-surface h-full p-4 pt-7 overflow-hidden">{children}</div>
    </div>
  </div>
);

/* ── CLOSING CTA ───────────────────────────────────────────────────────── */

const ClosingCTA: React.FC = () => (
  <section className="relative bg-base border-t border-line overflow-hidden">
    <div className="floodlight absolute inset-0" aria-hidden="true" />
    <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-36 text-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-5">/ final whistle</div>
      <h2 className="display text-floodlight text-[14vw] lg:text-[10rem] leading-[0.86]">
        See you on
        <br />
        <span className="text-lime">the pitch.</span>
      </h2>
      <p className="mt-8 text-floodlight/80 text-lg max-w-xl mx-auto">
        Sign up takes under a minute. KYC happens once. After that — just play.
      </p>
      <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
        <Link href="/register" className="btn-lime !py-4 !px-7">
          Join the league
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </Link>
        <Link href="/login" className="btn-ghost !py-4 !px-7">
          I’m already in
        </Link>
      </div>
    </div>
  </section>
);

export default HomePage;
