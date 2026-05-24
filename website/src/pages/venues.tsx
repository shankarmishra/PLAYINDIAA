import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /venues — public landing for pitch / court booking.
   Football-field hero, city selector pills, 6 venue cards, 4-step booking
   explainer, and a "list your venue" CTA for owners.
   ========================================================================= */

type VenueStatus = 'Available now' | 'Booked till 9 PM' | 'Open evenings' | 'Booked till 7 PM' | 'Few slots left';

type Venue = {
  name: string;
  sports: string[];
  area: string;
  city: string;
  rate: number;       // ₹ / hour
  capacity: string;   // e.g. "11-a-side" / "Up to 16"
  surface: string;    // e.g. "Astro turf"
  rating: number;
  status: VenueStatus;
  photo: string;      // unsplash photo id
  distance: string;
};

const VENUES: Venue[] = [
  {
    name: 'Cooperage Football Ground',
    sports: ['Football', '7-a-side'],
    area: 'Colaba',
    city: 'Mumbai',
    rate: 2400,
    capacity: '11-a-side · two halves',
    surface: 'Natural grass',
    rating: 4.8,
    status: 'Booked till 9 PM',
    photo: '1574629810360-7efbbe195018',
    distance: '3.2 km',
  },
  {
    name: 'Khar Gymkhana Tennis Court',
    sports: ['Tennis', 'Pickleball'],
    area: 'Khar West',
    city: 'Mumbai',
    rate: 800,
    capacity: '4 players · doubles',
    surface: 'Synthetic hard',
    rating: 4.7,
    status: 'Available now',
    photo: '1622279457486-62dcc4a431d6',
    distance: '1.4 km',
  },
  {
    name: 'Andheri Sports Complex',
    sports: ['Cricket', 'Box cricket'],
    area: 'Andheri West',
    city: 'Mumbai',
    rate: 1800,
    capacity: '6-a-side · turf wicket',
    surface: 'Astro turf',
    rating: 4.6,
    status: 'Few slots left',
    photo: '1531415074968-036ba1b575da',
    distance: '6.8 km',
  },
  {
    name: 'MIG Club Badminton Hall',
    sports: ['Badminton'],
    area: 'Bandra East',
    city: 'Mumbai',
    rate: 350,
    capacity: 'Singles or doubles',
    surface: 'Wooden · BWF spec',
    rating: 4.9,
    status: 'Open evenings',
    photo: '1626224583764-f87db24ac4ea',
    distance: '0.8 km',
  },
  {
    name: 'Shivaji Park Maidan',
    sports: ['Cricket', 'Football'],
    area: 'Dadar West',
    city: 'Mumbai',
    rate: 1200,
    capacity: 'Up to 22 · open field',
    surface: 'Natural · maidan',
    rating: 4.5,
    status: 'Booked till 7 PM',
    photo: '1517649763962-0c623066013b',
    distance: '4.4 km',
  },
  {
    name: 'Marine Lines Maidan',
    sports: ['Cricket', 'Football'],
    area: 'Marine Lines',
    city: 'Mumbai',
    rate: 1500,
    capacity: 'Up to 16 · turf nets',
    surface: 'Astro turf · LED lit',
    rating: 4.7,
    status: 'Available now',
    photo: '1540747913346-19e32dc3e97e',
    distance: '5.1 km',
  },
];

const CITIES = ['Mumbai', 'Pune', 'Bengaluru', 'Delhi', 'Chennai'];

const STEPS = [
  {
    n: '01',
    title: 'Pick your sport, set your time',
    body: 'Cricket, football, badminton, tennis, kabaddi — set a date and a window. The map filters to grounds that are actually free.',
  },
  {
    n: '02',
    title: 'Lock the slot with a tap',
    body: 'See real-time availability, surface type, lights, washroom, parking — everything you ask before paying. No phone calls to the manager.',
  },
  {
    n: '03',
    title: 'Pay via wallet · UPI · split',
    body: 'Pay yourself or split between teammates from the squad chat. Receipt auto-generated. Refund honest on cancellation per policy.',
  },
  {
    n: '04',
    title: 'Walk in, scan, play',
    body: "Show the QR at the gate or get checked in by the venue staff. No paper forms. If gear is part of the booking, it's waiting at reception.",
  },
];

const VenuesPage: React.FC = () => {
  const [city, setCity] = useState('Mumbai');

  // We only seed Mumbai venues, but the pill switcher feels live.
  const list = useMemo(() => (city === 'Mumbai' ? VENUES : VENUES.slice(0, 3)), [city]);

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Venues & Pitches — PlayIndia</title>
        <meta
          name="description"
          content="Book pitches, courts, halls and maidans by the hour. Walking distance, real-time availability, transparent pricing. Mumbai live, more cities rolling out."
        />
      </Head>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2400&q=85"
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
              1,400+ venues nationwide · {VENUES.length} live in Mumbai
            </span>
            <span className="hidden md:inline-flex items-center gap-3">
              <span>Avg lock-in · 38 sec</span>
              <span className="opacity-30">·</span>
              <span>Refund policy · honest</span>
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-9 display-tight text-floodlight text-6xl lg:text-[10.5rem] leading-[0.82] rise-in">
              Pitch book kar.
              <br />
              <span className="text-saffron">Walking</span>
              <br />
              distance se.
            </h1>
            <p className="lg:col-span-3 text-floodlight/85 text-lg leading-relaxed self-end rise-in" style={{ animationDelay: '.15s' }}>
              Turf, court, indoor hall, maidan — sab ek dashboard mein. Real-time availability,
              no manager-ko-call-karna, no cash advance. Tap se lock, QR se entry.
            </p>
          </div>

          {/* City selector pills */}
          <div className="mt-12 rise-in" style={{ animationDelay: '.3s' }}>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-3">/ choose your city</div>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCity(c)}
                  className={`px-4 py-2 rounded-full text-sm border transition-all inline-flex items-center gap-2 ${
                    city === c
                      ? 'bg-lime text-base border-lime'
                      : 'bg-base text-floodlight border-line hover:border-lime'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-8.5 8-14a8 8 0 1 0-16 0c0 5.5 8 14 8 14Z M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                  </svg>
                  {c}
                  {c !== 'Mumbai' && (
                    <span className="font-mono text-[9px] opacity-70 uppercase tracking-[0.14em]">
                      Beta
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 rise-in" style={{ animationDelay: '.4s' }}>
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Book a slot
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <a href="#how" className="btn-ghost !py-4 !px-7">
              How booking works ↓
            </a>
          </div>
        </div>
      </section>

      {/* ── VENUE GRID ──────────────────────────────────────────────────── */}
      <section className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-24">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                / open in {city}
              </div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl">
                Pitches near
                <br />
                <span className="text-saffron">you, tonight.</span>
              </h2>
            </div>
            <p className="text-floodlight/75 text-base max-w-md">
              Each card shows the surface, the capacity, the hourly rate and whether the lights are working.
              Honest filter — &quot;Available now&quot; means right now, not 9 PM.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {list.map((v, i) => (
              <VenueCard key={v.name} v={v} idx={i} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="text-muted font-mono uppercase tracking-[0.16em]">
              {list.length} venues in {city} · refreshed every 90 seconds
            </div>
            <Link href="/find-players" className="link-athletic text-floodlight">
              Need players for the slot? →
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW BOOKING WORKS ───────────────────────────────────────────── */}
      <section id="how" className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ four steps</div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl">
                Sport ke liye,
                <br />
                <span className="text-saffron">four taps.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              No paper waiver. No 30-min hold ke baad "sir slot gaya". The schedule on screen is
              the schedule at the gate — backed by the venue manager&apos;s same dashboard.
            </p>
          </div>

          <ol className="relative space-y-px bg-line border border-line rounded-2xl overflow-hidden">
            {STEPS.map((s) => (
              <li
                key={s.n}
                className="bg-surface p-6 lg:p-8 grid md:grid-cols-12 gap-5 group hover:bg-surface-2 transition-colors"
              >
                <div className="md:col-span-2 flex md:flex-col items-baseline md:items-start gap-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">step</div>
                  <div className="font-display text-saffron tnum text-5xl lg:text-6xl leading-none">{s.n}</div>
                </div>
                <div className="md:col-span-10">
                  <h3 className="font-display text-floodlight text-2xl lg:text-3xl leading-tight">{s.title}</h3>
                  <p className="mt-3 text-floodlight/70 text-[15px] leading-relaxed max-w-2xl">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="text-muted text-sm font-mono uppercase tracking-[0.16em]">
              Tap-to-play, average ~38 seconds end-to-end
            </div>
            <Link href="/register" className="btn-lime">
              Book a slot
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── LIST YOUR VENUE ─────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-base via-base/85 to-base/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="card p-6 lg:p-7 relative overflow-hidden">
              <div className="absolute -top-12 -left-12 w-40 h-40 bg-saffron/15 blur-3xl rounded-full" />
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">
                / venue · monthly snapshot
              </div>
              <div className="grid grid-cols-2 gap-px bg-line border border-line rounded-xl overflow-hidden">
                {[
                  { l: 'Slots booked', v: '184' },
                  { l: 'Utilisation', v: '78%' },
                  { l: 'Repeat squads', v: '42' },
                  { l: 'Net payout', v: '₹ 2.1L' },
                ].map((k) => (
                  <div key={k.l} className="bg-surface p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{k.l}</div>
                    <div className="mt-2 font-display tnum text-floodlight text-2xl leading-none">{k.v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-2.5">
                {[
                  { t: 'Mon · prime evening', v: '6/6 slots', tone: 'text-saffron' },
                  { t: 'Wed · day league',    v: '5/8 slots', tone: 'text-floodlight' },
                  { t: 'Sun · morning maidan', v: '7/7 slots', tone: 'text-saffron' },
                ].map((r) => (
                  <div key={r.t} className="flex items-center justify-between text-sm">
                    <span className="text-floodlight/85">{r.t}</span>
                    <span className={`font-mono tnum ${r.tone}`}>{r.v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                Auto-payout · weekly · direct to bank
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ for venue owners</div>
            <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.86]">
              Apna ground hai?
              <br />
              <span className="text-saffron">List karo.</span>
            </h2>
            <p className="mt-6 text-floodlight/85 text-lg leading-relaxed max-w-xl">
              Turf, court, hall, terrace, maidan — list in 12 minutes. PlayIndia handles bookings,
              payments, refunds, no-shows. You handle the lights and the chai. Flat 8% on
              successful bookings. Nothing else.
            </p>

            <ul className="mt-7 grid sm:grid-cols-2 gap-3 max-w-lg">
              {[
                'Live calendar + dynamic pricing',
                'No-show protection · auto-charged',
                'Tournament hosting add-on',
                'Photo + 3D walkthrough included',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-floodlight">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-saffron flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/partner" className="btn-lime !py-4 !px-7">
                List your venue
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
              <Link href="/contact" className="btn-ghost !py-4 !px-7">
                Talk to venue ops
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ─────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-36 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-5">/ tip-off</div>
          <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.9]">
            Slot ready.
            <br />
            <span className="text-saffron">Lights are on.</span>
          </h2>
          <p className="mt-8 text-floodlight/80 text-lg max-w-xl mx-auto">
            Within 5 km. Within 5 minutes. Pay split kar, QR scan kar, khel.
          </p>
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Book a venue
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link href="/partner" className="btn-ghost !py-4 !px-7">
              List your venue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Venue card ─────────────────────────────────────────────────────── */

const STATUS_TONE: Record<VenueStatus, { bg: string; text: string; dot: string }> = {
  'Available now':     { bg: 'bg-pitch/15',   text: 'text-pitch',   dot: 'bg-pitch' },
  'Open evenings':     { bg: 'bg-lime/15',    text: 'text-saffron',    dot: 'bg-lime' },
  'Few slots left':    { bg: 'bg-saffron/15', text: 'text-saffron', dot: 'bg-saffron' },
  'Booked till 7 PM':  { bg: 'bg-muted/15',   text: 'text-muted',   dot: 'bg-muted' },
  'Booked till 9 PM':  { bg: 'bg-muted/15',   text: 'text-muted',   dot: 'bg-muted' },
};

const VenueCard: React.FC<{ v: Venue; idx: number }> = ({ v, idx }) => {
  const tone = STATUS_TONE[v.status];
  return (
    <article
      className="card overflow-hidden group flex flex-col"
      style={{ animation: `rise-in .7s cubic-bezier(.16,.84,.3,1) ${0.05 + idx * 0.06}s both` }}
    >
      {/* Photo */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={`https://images.unsplash.com/photo-${v.photo}?auto=format&fit=crop&w=1200&q=80`}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/30 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${tone.bg} ${tone.text} text-[10px] font-mono uppercase tracking-[0.16em]`}>
            <span className={`w-1.5 h-1.5 rounded-full ${tone.dot} ${v.status === 'Available now' ? 'animate-pulse' : ''}`} />
            {v.status}
          </span>
        </div>
        <div className="absolute top-3 right-3 chip !py-1 !px-2.5 !text-[10px]">
          <svg viewBox="0 0 24 24" className="w-3 h-3 text-saffron" fill="currentColor">
            <path d="M12 2 14.9 8.6 22 9.3l-5.4 4.7 1.7 7L12 17.3 5.7 21l1.7-7L2 9.3l7.1-.7L12 2Z" />
          </svg>
          {v.rating.toFixed(1)}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-floodlight/80">
            {v.sports.join(' · ')}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-floodlight/80">
            {v.distance}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-floodlight text-xl leading-tight">{v.name}</h3>
        <p className="mt-1 text-muted text-sm">
          {v.area} · {v.city}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Capacity</div>
            <div className="text-floodlight mt-0.5">{v.capacity}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Surface</div>
            <div className="text-floodlight mt-0.5">{v.surface}</div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-line flex items-end justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Per hour</div>
            <div className="font-display tnum text-floodlight text-2xl leading-none mt-1">
              ₹ {v.rate.toLocaleString('en-IN')}
            </div>
          </div>
          <Link href="/register" className="btn-lime !py-2 !px-3.5 !text-[11px]">
            Book slot
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default VenuesPage;
