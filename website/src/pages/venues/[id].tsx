import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

/* =========================================================================
   /venues/[id] — venue detail page.
   Hero with name + sport pills + capacity + rate, 4-photo gallery,
   amenities grid, 7-day booking calendar with mock slots, pricing tiers,
   reviews, decorative map placeholder, similar venues sidebar.
   ========================================================================= */

const V = {
  id: 'cooperage-football-ground',
  name: 'Cooperage Football Ground',
  sports: ['Football', '7-a-side', '5-a-side'],
  area: 'Cooperage, Marine Drive',
  pincode: '400020',
  city: 'Mumbai',
  capacity: '11-a-side · 22 players',
  surface: 'Natural grass · 105 x 68 m',
  hourly: 1200,
  rating: 4.8,
  reviews: 412,
  about: `Heritage football ground tucked between the Cooperage seafront and Colaba. Natural turf maintained by the BMC groundsmen — playable in monsoon if you don't mind the slide. Floodlights till 10:30 PM, change rooms with hot water, security till 11. Locker rentals at front desk. Aaj khel, kal phir aana.`,
};

const PHOTOS = [
  '1574629810360-7efbbe195018',
  '1517649763962-0c623066013b',
  '1486286701208-1d58e9338013',
  '1540747913346-19e32dc3e97e',
];

type Amenity = { name: string; available: boolean };
const AMENITIES: Amenity[] = [
  { name: 'Parking · 40 cars',        available: true },
  { name: 'Changing room · m/f',       available: true },
  { name: 'Floodlights · LED',         available: true },
  { name: 'Restrooms · 4',             available: true },
  { name: 'Drinking water + cooler',   available: true },
  { name: 'First aid · trained staff', available: true },
  { name: 'Equipment rental',          available: true },
  { name: 'Cafeteria on-site',         available: false },
  { name: 'Spectator stands',          available: true },
  { name: 'Wi-Fi · free',              available: false },
  { name: 'Lockers · ₹50',             available: true },
  { name: 'CCTV · 24/7',               available: true },
];

const PRICING = [
  { tier: 'Off-peak',    when: 'Mon — Fri · 6 AM – 4 PM',  rate: 500 },
  { tier: 'Peak',        when: 'Mon — Fri · 4 PM – 10 PM', rate: 1200 },
  { tier: 'Weekend',     when: 'Sat — Sun · all day',      rate: 1500 },
  { tier: 'Floodlit',    when: 'Any day · 7 PM – 10 PM',   rate: 1800 },
];

type SlotState = 'free' | 'booked' | 'mine';
type Day = { label: string; date: string; slots: { time: string; state: SlotState }[] };
const CAL: Day[] = [
  { label: 'Mon', date: '02 Jun', slots: [
    { time: '06 AM', state: 'free' }, { time: '08 AM', state: 'booked' },
    { time: '04 PM', state: 'free' }, { time: '06 PM', state: 'booked' },
    { time: '08 PM', state: 'free' },
  ]},
  { label: 'Tue', date: '03 Jun', slots: [
    { time: '06 AM', state: 'booked' }, { time: '08 AM', state: 'free' },
    { time: '04 PM', state: 'free' }, { time: '06 PM', state: 'free' },
    { time: '08 PM', state: 'booked' },
  ]},
  { label: 'Wed', date: '04 Jun', slots: [
    { time: '06 AM', state: 'free' }, { time: '08 AM', state: 'free' },
    { time: '04 PM', state: 'booked' }, { time: '06 PM', state: 'mine' },
    { time: '08 PM', state: 'free' },
  ]},
  { label: 'Thu', date: '05 Jun', slots: [
    { time: '06 AM', state: 'free' }, { time: '08 AM', state: 'booked' },
    { time: '04 PM', state: 'free' }, { time: '06 PM', state: 'booked' },
    { time: '08 PM', state: 'booked' },
  ]},
  { label: 'Fri', date: '06 Jun', slots: [
    { time: '06 AM', state: 'booked' }, { time: '08 AM', state: 'free' },
    { time: '04 PM', state: 'free' }, { time: '06 PM', state: 'free' },
    { time: '08 PM', state: 'free' },
  ]},
  { label: 'Sat', date: '07 Jun', slots: [
    { time: '07 AM', state: 'booked' }, { time: '09 AM', state: 'booked' },
    { time: '04 PM', state: 'free' }, { time: '06 PM', state: 'booked' },
    { time: '08 PM', state: 'free' },
  ]},
  { label: 'Sun', date: '08 Jun', slots: [
    { time: '07 AM', state: 'free' }, { time: '09 AM', state: 'free' },
    { time: '04 PM', state: 'booked' }, { time: '06 PM', state: 'free' },
    { time: '08 PM', state: 'booked' },
  ]},
];

const REVIEWS = [
  { by: 'Imran Khan',     seed: 'Imran',   stars: 5, when: '3 days ago',  body: 'Turf is honest. Floodlights on dot 7 PM. Booking confirmation aata hai instantly — koi groundskeeper ko chase nahi karna padta.' },
  { by: 'Mehek Iyer',     seed: 'Mehek',   stars: 4, when: '1 week ago', body: 'Changing rooms theek hain, hot water tha. Parking thoda dur hai weekends pe but security helpful.' },
  { by: 'Rohit Kamble',   seed: 'Rohit',   stars: 5, when: '2 weeks ago', body: 'Best football ground in South Bombay. Played a 7-a-side after years, ground bilkul flat. Recommend booking 2 weeks ahead for weekends.' },
];

const SIMILAR = [
  { id: 'marine-lines-maidan',     name: 'Marine Lines Maidan',  area: 'Marine Lines', rate: 1500, photo: PHOTOS[1] },
  { id: 'shivaji-park-maidan',     name: 'Shivaji Park Maidan',  area: 'Dadar West',    rate: 1200, photo: PHOTOS[2] },
  { id: 'andheri-sports-complex',  name: 'Andheri Sports Complex', area: 'Andheri West', rate: 1800, photo: PHOTOS[3] },
];

const VenueDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>{V.name} — PlayIndia Venues</title>
        <meta
          name="description"
          content={`Book ${V.name} in ${V.area}, ${V.city}. ${V.sports.join(', ')} · ₹${V.hourly}/hour · ${V.rating}★ from ${V.reviews} bookings.`}
        />
      </Head>

      <Hero />
      <Gallery active={activePhoto} setActive={setActivePhoto} />

      <div className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-14">
            <About />
            <Amenities />
            <Calendar />
            <Pricing />
            <Reviews />
            <MapPlaceholder />
          </div>
          <aside className="lg:col-span-4 space-y-6">
            <BookingWidget />
            <Similar />
          </aside>
        </div>
      </div>
      <Breadcrumb id={String(id || V.id)} />
    </div>
  );
};

/* ── Hero ────────────────────────────────────────────────────────────── */
const Hero: React.FC = () => (
  <section className="relative overflow-hidden border-b border-line">
    <div className="absolute inset-0">
      <img
        src={`https://images.unsplash.com/photo-${PHOTOS[0]}?auto=format&fit=crop&w=2400&q=85`}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-35 scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-base/30 via-base/65 to-base/95" />
    </div>
    <div className="floodlight absolute inset-0" aria-hidden="true" />
    <div className="pitch-grid absolute inset-0 opacity-25" aria-hidden="true" />

    <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-12 lg:pt-16 pb-12 lg:pb-16">
      <Link href="/venues" className="link-athletic text-floodlight inline-flex items-center gap-2 mb-8">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M19 12H5m6 6-6-6 6-6" />
        </svg>
        All venues
      </Link>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        {V.sports.map((s) => (
          <span key={s} className="chip text-floodlight">{s}</span>
        ))}
        <span className="chip"><span className="chip-dot" /> Available today</span>
      </div>

      <h1 className="display-tight text-floodlight text-5xl lg:text-6xl rise-in max-w-5xl">
        {V.name}.
      </h1>

      <div className="mt-5 text-floodlight/85 text-lg flex flex-wrap items-center gap-x-5 gap-y-2">
        <span>{V.area}, {V.pincode}</span>
        <span className="opacity-30">·</span>
        <span className="font-mono">{V.capacity}</span>
        <span className="opacity-30">·</span>
        <span className="font-mono">{V.surface}</span>
      </div>

      <div className="mt-9 grid sm:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden max-w-2xl">
        <div className="bg-base/60 backdrop-blur p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Per hour</div>
          <div className="mt-2 font-display tnum text-saffron text-3xl lg:text-4xl leading-none">
            ₹ {V.hourly.toLocaleString('en-IN')}
          </div>
        </div>
        <div className="bg-base/60 backdrop-blur p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Rating</div>
          <div className="mt-2 font-display tnum text-floodlight text-3xl lg:text-4xl leading-none">
            {V.rating.toFixed(1)}<span className="text-saffron">★</span>
          </div>
        </div>
        <div className="bg-base/60 backdrop-blur p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Bookings</div>
          <div className="mt-2 font-display tnum text-floodlight text-3xl lg:text-4xl leading-none">
            {V.reviews.toLocaleString('en-IN')}
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── Gallery ─────────────────────────────────────────────────────────── */
const Gallery: React.FC<{ active: number; setActive: (i: number) => void }> = ({ active, setActive }) => (
  <section className="relative bg-surface border-y border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
      <div className="grid lg:grid-cols-12 gap-3">
        <div className="lg:col-span-8 aspect-[16/10] rounded-2xl overflow-hidden border border-line">
          <img
            src={`https://images.unsplash.com/photo-${PHOTOS[active]}?auto=format&fit=crop&w=1800&q=85`}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
          {PHOTOS.map((p, i) => (
            <button
              key={p}
              onClick={() => setActive(i)}
              className={`aspect-[16/10] lg:aspect-auto lg:h-full rounded-xl overflow-hidden border-2 transition-all ${
                active === i ? 'border-saffron' : 'border-line hover:border-floodlight/40'
              }`}
            >
              <img
                src={`https://images.unsplash.com/photo-${p}?auto=format&fit=crop&w=600&q=70`}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ── About ───────────────────────────────────────────────────────────── */
const About: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ about this ground</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-6">
      Ground <span className="text-saffron">ka mizaaj</span>.
    </h2>
    <p className="text-floodlight/85 text-lg leading-relaxed">{V.about}</p>
  </section>
);

/* ── Amenities ───────────────────────────────────────────────────────── */
const Amenities: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ amenities</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-7">
      Kya <span className="text-saffron">mil gaya</span>.
    </h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
      {AMENITIES.map((a) => (
        <div key={a.name} className="bg-surface p-4 flex items-center gap-3">
          <span className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
            a.available ? 'bg-pitch/15 text-pitch' : 'bg-base text-muted'
          }`}>
            {a.available ? (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12 5 5 9-11" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 6l12 12M18 6L6 18" /></svg>
            )}
          </span>
          <span className={`text-sm ${a.available ? 'text-floodlight' : 'text-muted line-through'}`}>
            {a.name}
          </span>
        </div>
      ))}
    </div>
  </section>
);

/* ── Calendar (7-day, decorative) ────────────────────────────────────── */
const Calendar: React.FC = () => (
  <section id="calendar">
    <div className="flex items-end justify-between gap-4 mb-6 flex-wrap">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ booking calendar</div>
        <h2 className="display text-floodlight text-4xl lg:text-5xl">
          Slot <span className="text-saffron">pakad lo</span>.
        </h2>
      </div>
      <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.16em] text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-pitch" /> Free</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-saffron" /> Yours</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-muted" /> Booked</span>
      </div>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
      {CAL.map((d) => (
        <div key={d.label} className="card p-3">
          <div className="text-center pb-2.5 mb-2.5 border-b border-line">
            <div className="font-display text-floodlight text-base uppercase">{d.label}</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mt-0.5">{d.date}</div>
          </div>
          <div className="space-y-1.5">
            {d.slots.map((s) => {
              const base = 'w-full text-[10.5px] font-mono uppercase tracking-[0.08em] px-2 py-1.5 rounded border';
              if (s.state === 'booked') return <div key={s.time} className={`${base} border-line/60 bg-base/50 text-muted line-through text-center`}>{s.time}</div>;
              if (s.state === 'mine')   return <div key={s.time} className={`${base} border-saffron bg-saffron/10 text-saffron text-center`}>{s.time} ✓</div>;
              return <button key={s.time} className={`${base} border-pitch/40 bg-surface text-floodlight hover:bg-pitch/10 hover:border-pitch text-center transition-colors`}>{s.time}</button>;
            })}
          </div>
        </div>
      ))}
    </div>

    <div className="mt-4 text-[11px] font-mono uppercase tracking-[0.16em] text-muted">
      Times in IST · 60-min slots · half-court splits available on weekday mornings
    </div>
  </section>
);

/* ── Pricing ─────────────────────────────────────────────────────────── */
const Pricing: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ pricing tiers</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-7">
      Rate <span className="text-saffron">saaf hai</span>.
    </h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {PRICING.map((p) => (
        <article key={p.tier} className="card p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{p.tier}</div>
          <div className="mt-4 font-display tnum text-floodlight text-3xl leading-none">
            ₹ {p.rate.toLocaleString('en-IN')}
          </div>
          <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.14em] text-saffron">per hour</div>
          <div className="mt-4 pt-4 border-t border-line text-xs text-floodlight/80 leading-relaxed">{p.when}</div>
        </article>
      ))}
    </div>
  </section>
);

/* ── Reviews ─────────────────────────────────────────────────────────── */
const Reviews: React.FC = () => (
  <section>
    <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ player reviews</div>
        <h2 className="display text-floodlight text-4xl lg:text-5xl">
          Players <span className="text-saffron">bol rahe</span>.
        </h2>
      </div>
      <div className="text-sm inline-flex items-center gap-2">
        <span className="font-display tnum text-floodlight text-3xl">{V.rating.toFixed(1)}</span>
        <span className="text-muted font-mono uppercase tracking-[0.14em] text-xs">{V.reviews} bookings</span>
      </div>
    </div>
    <div className="grid md:grid-cols-3 gap-4">
      {REVIEWS.map((r) => (
        <article key={r.by} className="card p-5">
          <div className="flex items-center gap-3">
            <img
              src={`https://api.dicebear.com/9.x/personas/svg?seed=${r.seed}&backgroundColor=ffffff`}
              alt={r.by}
              className="w-10 h-10 rounded-xl border border-line bg-surface-2"
            />
            <div className="flex-1 min-w-0">
              <div className="font-display text-floodlight text-sm leading-tight">{r.by}</div>
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted mt-0.5">{r.when}</div>
            </div>
            <div className="font-mono text-xs text-saffron">{'★'.repeat(r.stars)}</div>
          </div>
          <p className="mt-3.5 text-floodlight/80 text-sm leading-relaxed">{r.body}</p>
        </article>
      ))}
    </div>
  </section>
);

/* ── Map placeholder ─────────────────────────────────────────────────── */
const MapPlaceholder: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ location</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-6">
      Kahaan <span className="text-saffron">milta hai</span>.
    </h2>
    <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-line bg-surface-2">
      <div className="pitch-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-br from-pitch/15 via-transparent to-saffron/10" />
      {/* Decorative roads */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 450" preserveAspectRatio="none">
        <path d="M0 200 L800 220" stroke="rgba(12,16,25,0.18)" strokeWidth="3" fill="none" />
        <path d="M0 280 L800 260" stroke="rgba(12,16,25,0.12)" strokeWidth="2" fill="none" />
        <path d="M400 0 L420 450" stroke="rgba(12,16,25,0.12)" strokeWidth="2" fill="none" />
        <path d="M180 0 L160 450" stroke="rgba(12,16,25,0.08)" strokeWidth="1.5" fill="none" />
      </svg>
      {/* Pin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="relative">
          <span className="absolute inset-0 rounded-full bg-saffron/30 animate-ping" />
          <span className="relative block w-10 h-10 rounded-full bg-saffron border-4 border-base shadow-xl flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-base" fill="currentColor">
              <path d="M12 2C7.6 2 4 5.6 4 10c0 6 8 12 8 12s8-6 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
            </svg>
          </span>
        </div>
        <div className="mt-3 px-4 py-2 rounded-lg bg-floodlight text-lime font-mono text-xs uppercase tracking-[0.14em] shadow-xl">
          {V.area} · {V.pincode}
        </div>
      </div>
    </div>
    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
      <a href="#" className="link-athletic text-floodlight">Open in Google Maps →</a>
      <span className="text-muted font-mono uppercase tracking-[0.14em] text-xs">2 min walk from Churchgate stn</span>
    </div>
  </section>
);

/* ── Booking widget (right rail) ─────────────────────────────────────── */
const BookingWidget: React.FC = () => (
  <div className="lg:sticky lg:top-24">
    <div className="card p-6 relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-lime/15 blur-3xl rounded-full" />
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ quick book</div>

      <label className="block mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted block mb-1.5">Date</span>
        <input
          type="date"
          defaultValue="2026-06-04"
          className="w-full bg-base border border-line rounded-lg px-3 py-2.5 text-sm text-floodlight focus:border-saffron focus:outline-none"
        />
      </label>
      <label className="block mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted block mb-1.5">Slot</span>
        <select className="w-full bg-base border border-line rounded-lg px-3 py-2.5 text-sm text-floodlight focus:border-saffron focus:outline-none">
          <option>06:00 PM — 07:00 PM</option>
          <option>07:00 PM — 08:00 PM</option>
          <option>08:00 PM — 09:00 PM</option>
        </select>
      </label>
      <label className="block mb-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted block mb-1.5">Duration</span>
        <div className="flex gap-2">
          {['1 hr', '2 hrs', '3 hrs'].map((d, i) => (
            <button
              key={d}
              className={`flex-1 py-2 rounded-lg border text-xs font-mono uppercase tracking-[0.12em] ${
                i === 0 ? 'border-floodlight bg-floodlight text-lime' : 'border-line bg-surface text-floodlight'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </label>

      <div className="space-y-2 text-sm pt-4 border-t border-line">
        <div className="flex items-center justify-between text-floodlight/80">
          <span>Hourly rate</span>
          <span className="font-mono tnum">₹ {V.hourly.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex items-center justify-between text-floodlight/80">
          <span>Floodlight surcharge</span>
          <span className="font-mono tnum">₹ 200</span>
        </div>
        <div className="flex items-center justify-between text-floodlight/80">
          <span>GST · 18%</span>
          <span className="font-mono tnum">₹ 252</span>
        </div>
      </div>
      <div className="h-px bg-line my-4" />
      <div className="flex items-end justify-between mb-5">
        <span className="font-display text-floodlight uppercase">Total</span>
        <span className="font-display text-saffron tnum text-3xl">₹ 1,652</span>
      </div>
      <button className="btn-lime !w-full justify-center !py-3.5">
        Confirm booking
      </button>
      <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted text-center mt-3">
        Free cancel up to 12 hours before slot
      </p>
    </div>
  </div>
);

const Similar: React.FC = () => (
  <div className="card p-6">
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-5">/ similar venues</div>
    <div className="space-y-4">
      {SIMILAR.map((s) => (
        <Link key={s.id} href={`/venues/${s.id}`} className="flex items-center gap-3 group pb-4 border-b border-line/60 last:border-0 last:pb-0">
          <img
            src={`https://images.unsplash.com/photo-${s.photo}?auto=format&fit=crop&w=200&q=70`}
            alt={s.name}
            className="w-16 h-12 rounded-lg border border-line object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="font-display text-floodlight text-sm leading-tight group-hover:text-saffron transition-colors truncate">{s.name}</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted mt-0.5">{s.area}</div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="font-mono tnum text-floodlight text-sm">₹ {s.rate}</div>
            <div className="text-[9px] font-mono text-muted">per hour</div>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

const Breadcrumb: React.FC<{ id: string }> = ({ id }) => (
  <div className="bg-surface border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
      Home / Venues / <span className="text-floodlight">{id}</span>
    </div>
  </div>
);

export default VenueDetailPage;
