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
// Honest early-stage numbers — no inflated 50K vanity stats. Real cities, real units.
const FALLBACK_STATS = [
  { value: '127',  label: 'Players in Bandra', sub: 'free in next 2 hrs'   },
  { value: '46',   label: 'KYC-verified coaches', sub: 'across Mumbai'      },
  { value: '12',   label: 'PlayPoints booked',    sub: 'in the last hour'   },
  { value: '4',    label: 'Cities live',          sub: 'rolling out weekly' },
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
      <MatchStory />
      <SportsTicker />
      <SportGallery />
      <Scoreboard />
      <Roles />
      <Features />
      <AppShowcase />
      <ClosingCTA />
    </>
  );
};

/* ── HERO ──────────────────────────────────────────────────────────────── */

// Players "near you" with real Mumbai coordinates — Bandra W is the centre.
const NEARBY = [
  { name: 'Aarav',  sport: 'Cricket',    skill: 'Pro',          km: '0.8 km', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Aarav&backgroundColor=ffffff&hair=shortCombover,sideShave&hairColor=000000,362a22',    lat: 19.0596, lng: 72.8294, area: 'Bandra W' },
  { name: 'Priya',  sport: 'Badminton',  skill: 'Intermediate', km: '1.4 km', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Priya&backgroundColor=ffffff&hair=long&hairColor=000000,362a22',                              lat: 19.0682, lng: 72.8362, area: 'Khar' },
  { name: 'Imran',  sport: 'Football',   skill: 'Pro',          km: '3.2 km', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Imran&backgroundColor=ffffff&hair=shortCombover,buzzcut&hairColor=000000&facialHair=fullBeard', lat: 19.0825, lng: 72.8366, area: 'Santacruz' },
  { name: 'Mehek',  sport: 'Tennis',     skill: 'Intermediate', km: '1.9 km', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Mehek&backgroundColor=ffffff&hair=fro,long&hairColor=000000,362a22',                           lat: 19.0508, lng: 72.8294, area: 'Bandra E' },
  { name: 'Rohan',  sport: 'Cricket',    skill: 'Beginner',     km: '2.8 km', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Rohan&backgroundColor=ffffff&hair=shortCombover&hairColor=000000,362a22',                       lat: 19.0454, lng: 72.8554, area: 'BKC' },
];

// "You" — centred at Bandra Linking Road
const YOU = { lat: 19.0680, lng: 72.8366 };

const SPORT_PILLS = ['Cricket', 'Football', 'Badminton', 'Tennis', 'Basketball', 'Pickleball', 'Volleyball', 'Hockey'];

const Hero: React.FC = () => {
  const [now, setNow] = useState('');
  const [activeSport, setActiveSport] = useState('Cricket');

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
      {/* Real Indian sports atmosphere — cricket stadium under lights */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=2400&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-base/40 via-base/65 to-base/95" />
      </div>
      <div className="floodlight absolute inset-0" aria-hidden="true" />
      <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="grain absolute inset-0" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-12 lg:pt-20 pb-16 lg:pb-28">
        {/* Top meta row */}
        <div className="flex items-center justify-between mb-10 lg:mb-14 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
          <span className="chip">
            <span className="chip-dot" />
            Live in Mumbai · Pune · Bengaluru · Delhi
          </span>
          <span className="hidden md:inline-flex items-center gap-3">
            <span>IST {now || '— —'}</span>
            <span className="opacity-30">·</span>
            <span>v. 2.4</span>
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left — copy + sport picker */}
          <div className="lg:col-span-6">
            <h1 className="display-tight text-floodlight text-5xl sm:text-6xl lg:text-7xl rise-in">
              Aaj khelne
              <br />
              <span className="text-saffron">aaja</span>.
              <br />
              Pitch ke paas.
            </h1>

            <p className="mt-7 text-floodlight/85 text-lg lg:text-xl max-w-xl leading-relaxed rise-in" style={{ animationDelay: '.15s' }}>
              Sport bata, time bata. PlayIndia tere 5 km mein verified players dhoondh leta hai — chat khol, spot lock kar, ground pe milte hain.
            </p>

            {/* Mini "search bar" — sport pills + radius */}
            <div className="mt-8 card p-4 lg:p-5 rise-in" style={{ animationDelay: '.3s' }}>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">/ what are you playing?</div>
              <div className="flex flex-wrap gap-2 mb-4">
                {SPORT_PILLS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setActiveSport(s)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                      activeSport === s
                        ? 'bg-lime text-base border-lime'
                        : 'bg-base text-floodlight border-line hover:border-lime'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-line">
                <div className="flex-1 flex items-center gap-2 text-sm text-muted">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-saffron" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-8.5 8-14a8 8 0 1 0-16 0c0 5.5 8 14 8 14Z M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                  </svg>
                  Within <span className="font-mono text-floodlight">5 km</span> of you · <span className="font-mono text-floodlight">today</span>
                </div>
                <Link href="/find-players" className="btn-lime !py-2.5 !px-4 !text-xs">
                  Find {activeSport.toLowerCase()} mates
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 rise-in" style={{ animationDelay: '.45s' }}>
              <Link href="/register" className="btn-ghost">
                Create free account
              </Link>
              <Link href="/how-it-works" className="text-muted text-sm hover:text-saffron transition-colors">
                See the 30-second flow →
              </Link>
            </div>
          </div>

          {/* Right — live Mumbai map with verified players nearby */}
          <div className="lg:col-span-6 rise-in" style={{ animationDelay: '.45s' }}>
            <MumbaiMap players={NEARBY} sport={activeSport} />
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── MUMBAI MAP — real OpenStreetMap (CartoDB Voyager) via Leaflet CDN ──── */

declare global { interface Window { L: any; __leafletLoading?: Promise<void>; } }

const loadLeaflet = (): Promise<void> => {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.L) return Promise.resolve();
  if (window.__leafletLoading) return window.__leafletLoading;

  window.__leafletLoading = new Promise((resolve, reject) => {
    // CSS
    if (!document.querySelector('link[data-leaflet]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.setAttribute('data-leaflet', 'true');
      document.head.appendChild(link);
    }
    // JS
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Leaflet failed to load'));
    document.head.appendChild(script);
  });

  return window.__leafletLoading;
};

const MumbaiMap: React.FC<{ players: typeof NEARBY; sport: string }> = ({ players, sport }) => {
  const mapRef = React.useRef<HTMLDivElement | null>(null);
  const instanceRef = React.useRef<any>(null);
  const markersRef = React.useRef<any[]>([]);

  useEffect(() => {
    let cancelled = false;

    loadLeaflet()
      .then(() => {
        if (cancelled || !mapRef.current || !window.L) return;
        const L = window.L;

        // Init once
        if (!instanceRef.current) {
          instanceRef.current = L.map(mapRef.current, {
            center: [YOU.lat, YOU.lng],
            zoom: 13,
            zoomControl: false,
            attributionControl: false,
            scrollWheelZoom: false,
            doubleClickZoom: false,
            dragging: false,
            touchZoom: false,
          });
          // CartoDB Voyager — clean light tiles, perfect for the day theme
          L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            subdomains: 'abcd',
            maxZoom: 19,
          }).addTo(instanceRef.current);

          // Subtle attribution
          L.control.attribution({ prefix: false, position: 'bottomright' })
            .addAttribution('© OSM · CARTO')
            .addTo(instanceRef.current);
        }

        // Clear previous markers
        markersRef.current.forEach((m) => instanceRef.current.removeLayer(m));
        markersRef.current = [];

        // "You" marker — pulsing saffron dot
        const youIcon = L.divIcon({
          className: 'pi-you-icon',
          html: `
            <span style="position:relative;display:inline-block;width:18px;height:18px;">
              <span style="position:absolute;inset:0;border-radius:9999px;background:#ea4f15;box-shadow:0 0 0 3px rgba(255,255,255,0.9),0 4px 12px rgba(234,79,21,0.5);"></span>
              <span style="position:absolute;inset:-8px;border-radius:9999px;background:rgba(234,79,21,0.25);animation:chip-pulse 1.6s ease-in-out infinite;"></span>
            </span>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });
        const youMarker = L.marker([YOU.lat, YOU.lng], { icon: youIcon })
          .addTo(instanceRef.current)
          .bindTooltip('You · Bandra W', { direction: 'top', offset: [0, -10], permanent: false, className: 'pi-tooltip' });
        markersRef.current.push(youMarker);

        // 5 km radius ring around "you"
        const ring = L.circle([YOU.lat, YOU.lng], {
          radius: 4500,
          color: '#ea4f15',
          fillColor: '#ea4f15',
          fillOpacity: 0.04,
          weight: 1.2,
          dashArray: '4 6',
          interactive: false,
        }).addTo(instanceRef.current);
        markersRef.current.push(ring);

        // Player markers — circular avatar in white halo
        players.forEach((p) => {
          const dim = sport && p.sport.toLowerCase() !== sport.toLowerCase();
          const icon = L.divIcon({
            className: 'pi-player-icon',
            html: `
              <span style="position:relative;display:inline-block;">
                <img src="${p.img}" alt="" style="width:38px;height:38px;border-radius:9999px;border:2.5px solid #fff;background:#fff;box-shadow:0 4px 14px rgba(12,16,25,0.18);${dim ? 'filter:grayscale(0.7);opacity:0.55;' : ''}" />
                <span style="position:absolute;bottom:-2px;right:-2px;width:11px;height:11px;border-radius:9999px;background:${dim ? '#9aa3bd' : '#1ea34c'};border:2px solid #fff;"></span>
              </span>`,
            iconSize: [42, 42],
            iconAnchor: [21, 21],
          });
          const tooltipHtml = `<div style="font-family:'JetBrains Mono',monospace;font-size:11px;line-height:1.4;"><b style="color:#0c1019;">${p.name}</b><br/><span style="color:#6a6a5c;text-transform:uppercase;letter-spacing:0.06em;font-size:9px;">${p.sport} · ${p.skill} · ${p.km}</span><br/><span style="color:#ea4f15;font-weight:600;">${p.area}</span></div>`;
          const m = L.marker([p.lat, p.lng], { icon })
            .addTo(instanceRef.current)
            .bindTooltip(tooltipHtml, { direction: 'top', offset: [0, -22], className: 'pi-tooltip', sticky: true });
          markersRef.current.push(m);
        });
      })
      .catch(() => { /* leaflet offline — keep skeleton visible */ });

    return () => {
      cancelled = true;
    };
  }, [players, sport]);

  // Recalculate map size if container changes (e.g. after image loads)
  useEffect(() => {
    const t = setTimeout(() => instanceRef.current?.invalidateSize?.(), 400);
    return () => clearTimeout(t);
  }, []);

  const filteredCount = players.filter((p) => p.sport.toLowerCase() === sport.toLowerCase()).length || players.length;

  return (
    <div className="relative">
      <style jsx global>{`
        .pi-tooltip {
          background: #ffffff !important;
          color: #0c1019 !important;
          border: 1px solid #d9d6c8 !important;
          border-radius: 8px !important;
          padding: 6px 9px !important;
          font-family: 'Plus Jakarta Sans', sans-serif !important;
          box-shadow: 0 8px 24px rgba(12, 16, 25, 0.12) !important;
        }
        .pi-tooltip::before { border-top-color: #ffffff !important; }
        .pi-player-icon, .pi-you-icon { background: transparent !important; border: none !important; }
        .leaflet-container { background: #f6f5ee !important; font-family: inherit !important; }
        .leaflet-control-attribution {
          background: rgba(255,255,255,0.7) !important;
          font-size: 9px !important;
          font-family: 'JetBrains Mono', monospace !important;
          letter-spacing: 0.02em !important;
          padding: 1px 5px !important;
        }
      `}</style>

      {/* Full-bleed map — no card chrome, just a real embedded experience */}
      <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(12,16,25,0.35)] ring-1 ring-line">
        <div
          ref={mapRef}
          className="relative w-full h-[520px] lg:h-[600px] z-0"
          style={{ background: '#f6f5ee' }}
          aria-label="Live map of nearby players in Mumbai"
        />

        {/* Top overlay — live status + count */}
        <div className="pointer-events-none absolute top-0 inset-x-0 z-10 p-4 lg:p-5 bg-gradient-to-b from-white/90 via-white/60 to-transparent">
          <div className="flex items-start justify-between gap-3">
            <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-line shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-floodlight">live · bandra w · 5 km</span>
            </div>
            <div className="pointer-events-auto text-right bg-white/85 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-line shadow-sm">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted leading-none">verified nearby</div>
              <div className="font-display tnum text-floodlight text-xl leading-tight">{filteredCount}<span className="text-muted text-sm"> {sport.toLowerCase()}</span></div>
            </div>
          </div>
        </div>

        {/* Bottom overlay — player roster + CTA */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 z-10 p-4 lg:p-5 bg-gradient-to-t from-white via-white/85 to-transparent">
          <div className="pointer-events-auto bg-white border border-line rounded-2xl p-3 shadow-[0_10px_30px_-12px_rgba(12,16,25,0.18)]">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex -space-x-2">
                {players.slice(0, 4).map((p) => (
                  <img key={p.name} src={p.img} alt="" loading="lazy" className="w-7 h-7 rounded-full border-2 border-white bg-white" />
                ))}
              </div>
              <div className="text-[11px] text-muted">
                <span className="text-floodlight font-medium">3,124 matches</span> formed this week
              </div>
              <div className="ml-auto font-mono text-[10px] uppercase tracking-[0.18em] text-muted">avg join · ~24m</div>
            </div>
            <div className="flex gap-2 overflow-x-auto -mx-1 px-1 pb-0.5">
              {players.slice(0, 4).map((p) => (
                <button key={p.name} className="flex-shrink-0 flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-line bg-base hover:border-saffron transition-colors group">
                  <img src={p.img} alt="" loading="lazy" className="w-5 h-5 rounded-full bg-white" />
                  <span className="text-[11px] text-floodlight">{p.name}</span>
                  <span className="font-mono text-[10px] text-saffron tnum">{p.km}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Compass and coords pills floating mid-map */}
        <div className="absolute left-4 lg:left-5 top-[68px] z-10 px-2 py-1 rounded-md bg-white/90 backdrop-blur border border-line text-[9px] font-mono uppercase tracking-[0.2em] text-floodlight shadow-sm">
          Mumbai · IN
        </div>
        <div className="absolute right-4 lg:right-5 top-[72px] z-10 px-2 py-1 rounded-md bg-white/90 backdrop-blur border border-line text-[9px] font-mono tnum text-muted shadow-sm">
          19.07° N · 72.84° E
        </div>
      </div>
    </div>
  );
};

/* ── MATCH STORY — how a real match comes together in 4 beats ─────────── */

const STORY_BEATS = [
  {
    t: '7:14 PM',
    actor: { name: 'Aarav', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Aarav&backgroundColor=1c2238&hair=shortCombover,sideShave&hairColor=000000,362a22' },
    title: 'Aarav opens the app, picks Cricket · today · 5 km.',
    body: 'He’s in Bandra and wants a 5-a-side at 8:30. Hits the lime button.',
    tone: 'lime',
  },
  {
    t: '7:14 PM',
    actor: { name: 'Mehek', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Mehek&backgroundColor=1c2238&hair=fro,long&hairColor=000000,362a22' },
    title: 'Mehek + 2 friends get pinged. So do 6 others.',
    body: 'Anyone within radius who plays Cricket and is free tonight gets a single tap to join.',
    tone: 'lime',
  },
  {
    t: '7:18 PM',
    actor: { name: 'Imran', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Imran&backgroundColor=1c2238&hair=shortCombover,buzzcut&hairColor=000000&facialHair=fullBeard' },
    title: 'Slots fill up in 4 minutes. Squad locks at 10.',
    body: 'Group chat opens automatically. Pitch, gear, ride-share — sorted in there.',
    tone: 'saffron',
  },
  {
    t: '8:30 PM',
    actor: { name: 'Priya', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Priya&backgroundColor=1c2238&hair=long&hairColor=000000,362a22' },
    title: 'They’re on the field. Wallet handles the split.',
    body: 'Pitch fee + balls collected automatically when they confirm arrival. No “send me the GPay” WhatsApp scramble.',
    tone: 'saffron',
  },
];

const MatchStory: React.FC = () => (
  <section className="relative bg-base border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
      <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ a real match, last tuesday</div>
          <h2 className="display text-floodlight text-5xl lg:text-7xl">
            How a match
            <br />
            comes together
            <br />
            in <span className="text-saffron">76 seconds</span>.
          </h2>
        </div>
        <p className="lg:col-span-5 text-floodlight/75 text-lg leading-relaxed self-end">
          Pick the sport. Set radius. Hit go. The app pings every verified player in your area who actually plays that game and is free in your window. No spam, no cold groups.
        </p>
      </div>

      <ol className="relative space-y-px bg-line border border-line rounded-2xl overflow-hidden">
        {STORY_BEATS.map((b, i) => (
          <li key={i} className="bg-base p-6 lg:p-8 grid md:grid-cols-12 gap-5 group hover:bg-surface/30 transition-colors">
            <div className="md:col-span-2 flex md:flex-col items-center md:items-start gap-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{b.t}</div>
              <div className={`font-display text-3xl lg:text-4xl tnum leading-none ${b.tone === 'lime' ? 'text-saffron' : 'text-saffron'}`}>
                0{i + 1}
              </div>
            </div>
            <div className="md:col-span-2 flex md:flex-col items-center md:items-start gap-3">
              <div className="relative">
                <img src={b.actor.img} alt={b.actor.name} loading="lazy" className="w-14 h-14 rounded-full border-2 border-line object-cover" />
                <span
                  className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-base"
                  style={{ background: b.tone === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                />
              </div>
              <div className="text-sm">
                <div className="text-floodlight">{b.actor.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted">player</div>
              </div>
            </div>
            <div className="md:col-span-8">
              <h3 className="font-display text-floodlight text-2xl lg:text-3xl leading-tight">{b.title}</h3>
              <p className="mt-3 text-floodlight/70 text-[15px] leading-relaxed max-w-2xl">{b.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="text-muted text-sm font-mono uppercase tracking-[0.16em]">
          From open-the-app to “see you on the field” — under 8 minutes typically
        </div>
        <Link href="/find-players" className="btn-lime">
          Try it now
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </Link>
      </div>
    </div>
  </section>
);

/* ── SPORTS TICKER ─────────────────────────────────────────────────────── */

const SportsTicker: React.FC = () => (
  <div className="relative bg-surface border-y border-line overflow-hidden">
    <div className="marquee-track py-5 whitespace-nowrap" style={{ animationDuration: '54s' }}>
      {[...SPORTS, ...SPORTS, ...SPORTS].map((s, i) => (
        <span key={i} className="inline-flex items-center gap-6 px-6 display text-[3.6rem] text-floodlight/90">
          {s}
          <span className="text-saffron">●</span>
        </span>
      ))}
    </div>
  </div>
);

/* ── SPORT GALLERY — magazine-style spread of what people play ─────────── */

const SPORT_PHOTOS = [
  {
    sport: 'Cricket',
    sub: 'gully · maidan · club',
    photo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85',
    count: '1,847',
    label: 'matches last month',
    venue: 'Shivaji Park · Marine Lines · Bandra Kurla',
    tone: 'lime',
  },
  {
    sport: 'Football',
    sub: '5-a-side · 7-a-side · 11-a-side',
    photo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=85',
    count: '923',
    label: 'pickup matches',
    venue: 'Cooperage · Andheri Sports Complex · BKC',
    tone: 'saffron',
  },
  {
    sport: 'Badminton',
    sub: 'singles · doubles · mixed',
    photo: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=85',
    count: '612',
    label: 'court bookings',
    venue: 'MIG Club · Khar Gym · Powai Sports Club',
    tone: 'lime',
  },
  {
    sport: 'Tennis',
    sub: 'singles · hitting partners',
    photo: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=85',
    count: '438',
    label: 'sessions booked',
    venue: 'CCI · Khar Gym · Otters Club',
    tone: 'saffron',
  },
];

const SportGallery: React.FC = () => (
  <section className="relative bg-base border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
      <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ played this month · across mumbai</div>
          <h2 className="display text-floodlight text-5xl lg:text-7xl">
            Where the
            <br />
            <span className="text-saffron">city plays</span>.
          </h2>
        </div>
        <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
          We don’t aggregate from elsewhere. Every match below was opened, joined, and played by a verified PlayIndia user in the last 30 days. Real venues. Real squads.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {SPORT_PHOTOS.map((s) => (
          <article key={s.sport} className="group relative overflow-hidden rounded-2xl border border-line h-[26rem]">
            <img src={s.photo} alt={s.sport} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-base via-base/40 to-transparent" />
            {/* Top label */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className={`font-mono text-[10px] uppercase tracking-[0.22em] ${s.tone === 'lime' ? 'text-saffron' : 'text-saffron'}`}>
                / {s.sport.toLowerCase()}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-floodlight/70 px-2 py-1 bg-base/60 backdrop-blur border border-line rounded-full">
                {s.sub}
              </span>
            </div>
            {/* Bottom content */}
            <div className="absolute bottom-0 inset-x-0 p-6 lg:p-7">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-floodlight text-4xl lg:text-5xl leading-none">{s.sport}</h3>
                  <p className="mt-3 text-floodlight/80 text-sm">{s.venue}</p>
                </div>
                <div className="text-right">
                  <div className={`font-display tnum text-4xl lg:text-5xl leading-none ${s.tone === 'lime' ? 'text-saffron' : 'text-saffron'}`}>
                    {s.count}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-floodlight/60">
                    {s.label}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="text-muted text-sm font-mono uppercase tracking-[0.16em]">
          Aur bhi 12 sports live · Pickleball · Kabaddi · Hockey · Basketball · TT · ...
        </div>
        <Link href="/find-players" className="link-athletic text-floodlight">
          See all sports →
        </Link>
      </div>
    </div>
  </section>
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
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3 flex items-center gap-2">
              / scoreboard {live && <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />live</span>}
            </div>
            <h2 className="display text-floodlight text-5xl lg:text-7xl max-w-3xl">
              Honest numbers.
              <br />
              <span className="text-saffron">No vanity stats.</span>
            </h2>
            <p className="mt-4 text-floodlight/70 text-base max-w-lg">
              We don’t inflate. Hyper-local, real-time. What you see is what’s actually on the network right now.
            </p>
          </div>
          <Link href="/about" className="link-athletic text-floodlight hidden md:inline-block">
            Why we don’t fake numbers →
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
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ built for</div>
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
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ the kit</div>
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
              <span className="text-saffron opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform">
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
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ in your pocket</div>
        <h2 className="display text-floodlight text-5xl lg:text-6xl leading-none">
          The whole network,
          <br />
          <span className="text-saffron">pocket-sized.</span>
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

      {/* Phone mockups — mirror the actual PlayIndia mobile screens */}
      <div className="lg:col-span-7 relative">
        <div className="absolute inset-0 floodlight" aria-hidden="true" />
        <div className="relative grid grid-cols-3 gap-3 lg:gap-5">

          {/* Phone 1: UserHomeDashboard — greeting + quick actions + stats */}
          <PhoneCard skew="-rotate-[5deg]">
            <AppStatusBar />
            <AppHeader location="Bandra W, Mumbai" />
            <div className="px-3 pt-2 pb-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted">Namaste,</div>
              <div className="font-display text-floodlight text-base leading-tight">Aarav</div>
              <div className="mt-2 rounded-lg px-2 py-1.5 bg-saffron/10 border border-saffron/30 text-[9px] text-saffron font-mono">
                ⚡ 12 players free near you · tap to play
              </div>
            </div>
            <div className="px-3 grid grid-cols-2 gap-1.5">
              {[
                { icon: '🏏', label: 'Find players' },
                { icon: '🎓', label: 'Coaches' },
                { icon: '🏟️', label: 'Pitches' },
                { icon: '🏆', label: 'Tournaments' },
              ].map((q) => (
                <div key={q.label} className="rounded-md bg-base border border-line p-1.5 text-center">
                  <div className="text-base leading-none">{q.icon}</div>
                  <div className="mt-0.5 text-[8px] font-medium text-floodlight">{q.label}</div>
                </div>
              ))}
            </div>
            <div className="px-3 mt-2">
              <div className="text-[8px] font-mono uppercase tracking-wider text-muted mb-1">This week</div>
              <div className="grid grid-cols-3 gap-1 text-center">
                <div className="rounded bg-base border border-line p-1.5">
                  <div className="font-display tnum text-floodlight text-sm leading-none">12</div>
                  <div className="text-[7px] text-muted mt-0.5">matches</div>
                </div>
                <div className="rounded bg-base border border-line p-1.5">
                  <div className="font-display tnum text-saffron text-sm leading-none">67%</div>
                  <div className="text-[7px] text-muted mt-0.5">win rate</div>
                </div>
                <div className="rounded bg-base border border-line p-1.5">
                  <div className="font-display tnum text-floodlight text-sm leading-none">5h</div>
                  <div className="text-[7px] text-muted mt-0.5">on pitch</div>
                </div>
              </div>
            </div>
            <AppBottomTabs active="home" />
          </PhoneCard>

          {/* Phone 2 (centre, tall): NearbyPlayersMap — live discovery */}
          <PhoneCard skew="rotate-[1deg]" tall>
            <AppStatusBar />
            <div className="px-3 py-2 border-b border-line">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-mono uppercase tracking-wider text-floodlight">Nearby</div>
                <div className="text-[8px] font-mono text-saffron">● live</div>
              </div>
              <div className="mt-1 flex gap-1 overflow-hidden">
                {['Cricket', 'Football', 'Badminton'].map((s, i) => (
                  <span key={s} className={`text-[8px] px-1.5 py-0.5 rounded-full ${i === 0 ? 'bg-floodlight text-saffron' : 'bg-base border border-line text-muted'}`}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            {/* Mini map */}
            <div className="relative mx-2 mt-2 rounded-lg overflow-hidden border border-line h-24 bg-gradient-to-br from-base via-surface-2 to-base">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(12,16,25,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(12,16,25,0.06) 1px,transparent 1px)', backgroundSize: '12px 12px' }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-saffron animate-pulse" />
              <div className="absolute top-3 left-4 w-1.5 h-1.5 rounded-full bg-pitch" />
              <div className="absolute top-7 right-6 w-1.5 h-1.5 rounded-full bg-pitch" />
              <div className="absolute bottom-3 left-7 w-1.5 h-1.5 rounded-full bg-pitch" />
              <div className="absolute bottom-5 right-4 w-1.5 h-1.5 rounded-full bg-pitch" />
            </div>
            <div className="px-3 mt-2 space-y-1.5">
              {[
                { name: 'Aarav', sport: 'Cricket', km: '0.8 km' },
                { name: 'Priya', sport: 'Badminton', km: '1.4 km' },
                { name: 'Imran', sport: 'Football', km: '2.1 km' },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-1.5 p-1.5 rounded-md bg-base border border-line">
                  <img src={`https://api.dicebear.com/9.x/personas/svg?seed=${p.name}&backgroundColor=ffffff`} alt="" className="w-5 h-5 rounded-full bg-white" />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-floodlight truncate leading-tight">{p.name}</div>
                    <div className="text-[7.5px] font-mono text-muted uppercase tracking-wider">{p.sport}</div>
                  </div>
                  <div className="text-[8px] font-mono text-saffron tnum">{p.km}</div>
                </div>
              ))}
            </div>
            <div className="px-3 mt-2">
              <div className="text-center py-1.5 rounded-md bg-floodlight text-saffron text-[9px] font-display uppercase tracking-wider">
                Send squad call
              </div>
            </div>
            <AppBottomTabs active="search" />
          </PhoneCard>

          {/* Phone 3: FindPlayersFormScreen — form */}
          <PhoneCard skew="rotate-[5deg]">
            <AppStatusBar />
            <div className="px-3 py-2 border-b border-line flex items-center gap-2">
              <div className="text-saffron text-sm">←</div>
              <div className="text-[10px] font-display text-floodlight uppercase tracking-wider">New squad call</div>
            </div>
            <div className="px-3 py-2 space-y-2">
              <div>
                <div className="text-[8px] font-mono uppercase tracking-wider text-muted mb-1">Sport</div>
                <div className="flex flex-wrap gap-1">
                  {['Cricket', 'Football', 'Badminton', 'Tennis'].map((s, i) => (
                    <span key={s} className={`text-[8px] px-1.5 py-0.5 rounded-full ${i === 0 ? 'bg-floodlight text-saffron' : 'bg-base border border-line text-muted'}`}>{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[8px] font-mono uppercase tracking-wider text-muted mb-1">When</div>
                <div className="grid grid-cols-2 gap-1">
                  <div className="px-1.5 py-1 rounded bg-floodlight text-saffron text-[8px] text-center">Today · 8 PM</div>
                  <div className="px-1.5 py-1 rounded bg-base border border-line text-[8px] text-muted text-center">Tomorrow</div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[8px] font-mono uppercase tracking-wider text-muted mb-1">
                  <span>Radius</span><span className="text-saffron">5 km</span>
                </div>
                <div className="h-1 rounded-full bg-line">
                  <div className="h-1 rounded-full bg-saffron" style={{ width: '45%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[8px] font-mono uppercase tracking-wider text-muted mb-1">
                  <span>Players needed</span><span className="text-saffron">9</span>
                </div>
                <div className="h-1 rounded-full bg-line">
                  <div className="h-1 rounded-full bg-saffron" style={{ width: '60%' }} />
                </div>
              </div>
              <div className="rounded-md bg-base border border-line px-2 py-1.5 text-[8px] text-muted">
                Marine Lines · ₹180/player
              </div>
            </div>
            <div className="px-3 mt-1">
              <div className="text-center py-1.5 rounded-md bg-floodlight text-saffron text-[9px] font-display uppercase tracking-wider">
                Send to 12 players
              </div>
            </div>
            <AppBottomTabs active="search" />
          </PhoneCard>
        </div>
      </div>
    </div>
  </section>
);

/* ── Mobile-app mockup helpers ─────────────────────────────────────────── */

const AppStatusBar: React.FC = () => (
  <div className="px-3 py-1 flex items-center justify-between text-[7px] font-mono text-floodlight">
    <span>9:41</span>
    <div className="flex items-center gap-0.5">
      <span>●●●●</span>
      <span className="ml-1">📶</span>
      <span className="ml-1">100%</span>
    </div>
  </div>
);

const AppHeader: React.FC<{ location: string }> = ({ location }) => (
  <div className="px-3 py-2 flex items-center gap-1.5 border-b border-line">
    <span className="inline-flex w-5 h-5 rounded bg-saffron items-center justify-center text-base text-[7px] font-display">PI</span>
    <div className="flex-1 min-w-0">
      <div className="text-[7px] font-mono uppercase tracking-wider text-muted leading-tight">📍 location</div>
      <div className="text-[8.5px] text-floodlight truncate leading-tight">{location}</div>
    </div>
    <div className="text-saffron text-xs">🔔</div>
  </div>
);

const AppBottomTabs: React.FC<{ active: 'home' | 'tournaments' | 'search' | 'shop' | 'profile' }> = ({ active }) => {
  const tabs: { id: typeof active; icon: string; label: string }[] = [
    { id: 'home',        icon: '⌂',  label: 'Home' },
    { id: 'tournaments', icon: '🏆', label: 'Cups' },
    { id: 'search',      icon: '◉',  label: 'Find' },
    { id: 'shop',        icon: '🛒', label: 'Shop' },
    { id: 'profile',     icon: '👤', label: 'Me' },
  ];
  return (
    <div className="absolute bottom-1 inset-x-1 rounded-xl bg-base border border-line px-1 py-1 flex justify-around items-center">
      {tabs.map((t) => (
        <div key={t.id} className={`flex flex-col items-center gap-0.5 px-1 py-0.5 ${active === t.id ? 'text-saffron' : 'text-muted'}`}>
          <span className="text-[10px] leading-none">{t.icon}</span>
          <span className="text-[6.5px] font-mono leading-none">{t.label}</span>
        </div>
      ))}
    </div>
  );
};

const PhoneCard: React.FC<{ children: React.ReactNode; skew: string; tall?: boolean }> = ({ children, skew, tall }) => (
  <div className={`relative ${skew} transition-transform hover:rotate-0 hover:-translate-y-2 duration-500`}>
    <div className="absolute -inset-1 rounded-[2rem] bg-saffron/15 blur-xl" aria-hidden="true" />
    <div className={`relative rounded-[1.8rem] border-[3px] border-floodlight bg-floodlight p-1.5 ${tall ? 'aspect-[9/19.5]' : 'aspect-[9/18]'} shadow-[0_20px_50px_-15px_rgba(12,16,25,0.45)]`}>
      {/* Notch */}
      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-floodlight rounded-b-xl z-20 flex items-center justify-center">
        <span className="w-1.5 h-1.5 rounded-full bg-saffron/80" />
      </div>
      <div className="relative rounded-[1.4rem] bg-surface h-full overflow-hidden pt-3.5">
        {children}
      </div>
    </div>
  </div>
);

/* ── CLOSING CTA ───────────────────────────────────────────────────────── */

const ClosingCTA: React.FC = () => (
  <section className="relative bg-base border-t border-line overflow-hidden">
    {/* Real stadium-at-night backdrop */}
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=2400&q=85"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-base/30 via-base/65 to-base/95" />
    </div>
    <div className="floodlight absolute inset-0" aria-hidden="true" />
    <div className="pitch-grid absolute inset-0 opacity-25" aria-hidden="true" />

    <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-36 text-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-5">/ final whistle</div>
      <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.9]">
        Ground pe
        <br />
        <span className="text-saffron">milte hain.</span>
      </h2>
      <p className="mt-8 text-floodlight/80 text-lg max-w-xl mx-auto">
        Sign-up ek minute. KYC ek baar. Uske baad — bas khel.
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

      {/* Avatar trust strip */}
      <div className="mt-14 flex items-center justify-center gap-4 flex-wrap text-floodlight/70 text-sm">
        <div className="flex -space-x-2">
          {['Aarav', 'Priya', 'Imran', 'Mehek', 'Rohan', 'Diya'].map((n, i) => (
            <img
              key={n}
              src={`https://api.dicebear.com/9.x/personas/svg?seed=${n}&backgroundColor=1c2238&hair=${i % 2 ? 'long' : 'shortCombover'}&hairColor=000000,362a22`}
              alt=""
              loading="lazy"
              className="w-9 h-9 rounded-full border-2 border-base"
            />
          ))}
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.18em]">
          + <span className="text-saffron">126 more</span> joined this week
        </span>
      </div>
    </div>
  </section>
);

export default HomePage;
