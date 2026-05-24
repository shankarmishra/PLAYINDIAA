import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /find-players — the showcase page for PlayIndia's core feature:
   real-time discovery of nearby verified players. Built around a live
   radar mock, character cards, a 4-beat story, a feed ticker, and an
   atmospheric stadium photo. Heavy use of randomuser.me avatars.
   ========================================================================= */

const SPORTS = [
  { id: 'cricket',    label: 'Cricket',     count: 47 },
  { id: 'football',   label: 'Football',    count: 38 },
  { id: 'badminton',  label: 'Badminton',   count: 29 },
  { id: 'tennis',     label: 'Tennis',      count: 18 },
  { id: 'pickleball', label: 'Pickleball',  count: 14 },
  { id: 'basketball', label: 'Basketball',  count: 11 },
];

const PLAYERS = [
  { name: 'Aarav Mehta',     handle: '@aarav.bats',    sport: 'Cricket',    skill: 'Pro',          km: '0.8',  rating: 4.9, matches: 124, img: 'https://randomuser.me/api/portraits/men/32.jpg',   bio: 'Right-arm seamer. Tuesdays + Sundays.' },
  { name: 'Priya Sharma',    handle: '@priyasmash',    sport: 'Badminton',  skill: 'Intermediate', km: '1.4',  rating: 4.7, matches: 86,  img: 'https://randomuser.me/api/portraits/women/44.jpg', bio: 'Singles preferred, doubles on weekends.' },
  { name: 'Imran Khan',      handle: '@imran.ten',     sport: 'Football',   skill: 'Pro',          km: '2.1',  rating: 4.8, matches: 211, img: 'https://randomuser.me/api/portraits/men/68.jpg',   bio: 'Left-back. Will play in the rain.' },
  { name: 'Mehek Iyer',      handle: '@mehek_t',       sport: 'Tennis',     skill: 'Intermediate', km: '1.9',  rating: 4.6, matches: 64,  img: 'https://randomuser.me/api/portraits/women/65.jpg', bio: 'Looking for hitting partners post-7pm.' },
  { name: 'Rohan Patil',     handle: '@rohan.kt',      sport: 'Cricket',    skill: 'Beginner',     km: '2.8',  rating: 4.3, matches: 12,  img: 'https://randomuser.me/api/portraits/men/55.jpg',   bio: 'New to the city, learning to bowl.' },
  { name: 'Diya Krishnan',   handle: '@diya.k',        sport: 'Pickleball', skill: 'Intermediate', km: '3.4',  rating: 4.8, matches: 39,  img: 'https://randomuser.me/api/portraits/women/12.jpg', bio: 'Pickleball or nothing. Weekend evenings.' },
];

const FEED = [
  { who: 'Riya',   what: 'just hit go for Football in Andheri W',         when: 'now',     tone: 'lime' },
  { who: 'Aman',   what: 'joined a Cricket squad at Marine Lines',         when: '2 min',   tone: 'lime' },
  { who: 'Sahil',  what: 'is looking for one more for Pickleball doubles', when: '4 min',   tone: 'saffron' },
  { who: 'Tara',   what: 'opened a Tennis hit at Khar Gymkhana',           when: '7 min',   tone: 'lime' },
  { who: 'Kabir',  what: 'is hosting a friendly 7-a-side at 8:30 PM',      when: '11 min',  tone: 'saffron' },
];

const FindPlayersPage: React.FC = () => {
  const [activeSport, setActiveSport] = useState('cricket');
  const sportLabel = SPORTS.find((s) => s.id === activeSport)?.label || 'Cricket';
  const filtered = PLAYERS.filter((p) => p.sport.toLowerCase() === activeSport);
  const shown = filtered.length ? filtered : PLAYERS.slice(0, 3);

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Find nearby players in real time — PlayIndia</title>
        <meta name="description" content="Pick a sport, pick a time. PlayIndia surfaces verified players around you in seconds." />
      </Head>

      {/* ── Hero with atmospheric photo backdrop ───────────────────────── */}
      <section className="relative overflow-hidden border-b border-line">
        {/* Atmospheric photo background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-base/40 via-base/85 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-24 pb-16 lg:pb-24">
          <div className="chip mb-8">
            <span className="chip-dot" />
            Discovery is live across 134 cities
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-9 display-tight text-floodlight text-6xl lg:text-[11rem] leading-[0.82]">
              Your next match
              <br />
              is <span className="text-lime">2.1 km</span>
              <br />
              away.
            </h1>
            <p className="lg:col-span-3 text-floodlight/85 text-lg leading-relaxed">
              Real players. Real availability. Real-time. PlayIndia’s discovery doesn’t use third-party feeds — only verified people on the network.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Open the radar
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <a href="#flow" className="btn-ghost !py-4 !px-7">
              How it works ↓
            </a>
          </div>
        </div>
      </section>

      {/* ── Live discovery panel ──────────────────────────────────────── */}
      <section className="relative bg-base border-b border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ live discovery · this minute</div>
              <h2 className="display text-floodlight text-5xl lg:text-6xl">
                {SPORTS.find((s) => s.id === activeSport)?.count} {sportLabel.toLowerCase()} players
                <br />
                are online around you.
              </h2>
            </div>
            <div className="font-mono text-xs text-muted">
              within <span className="text-floodlight">5 km</span> of Bandra · updated <span className="text-lime">just now</span>
            </div>
          </div>

          {/* Sport selector */}
          <div className="flex flex-wrap gap-2 mb-10">
            {SPORTS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSport(s.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition-all ${
                  activeSport === s.id
                    ? 'bg-lime text-base border-lime'
                    : 'bg-base text-floodlight border-line hover:border-lime'
                }`}
              >
                {s.label}
                <span className={`font-mono text-[10px] tnum ${activeSport === s.id ? 'text-base/70' : 'text-muted'}`}>
                  {s.count}
                </span>
              </button>
            ))}
          </div>

          {/* Player card grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {shown.map((p) => (
              <PlayerCard key={p.name} player={p} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/register" className="text-muted hover:text-lime font-mono text-sm uppercase tracking-[0.16em]">
              Sign up to see the full radar →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Story flow ────────────────────────────────────────────────── */}
      <section id="flow" className="relative bg-surface border-b border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ the flow · ~ 8 minutes total</div>
              <h2 className="display text-floodlight text-5xl lg:text-6xl">
                Open the app.
                <br />
                Be on the field
                <br />
                <span className="text-saffron">before sunset.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              Four taps from the home screen to a locked-in match with people you’ve never met but who actually play.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {[
              { n: '01', t: 'Pick & ping', b: 'Sport, time, radius, players needed. Tap go. We notify everyone in range who matches.' },
              { n: '02', t: 'Watch slots fill', b: 'Verified players accept with one tap. You see a live counter — 2/10, 6/10, full.' },
              { n: '03', t: 'Auto squad chat', b: 'A group chat opens with the people who joined. Confirm pitch, gear, ride.' },
              { n: '04', t: 'Show up, pay split', b: 'Wallet handles the pitch fee, refs, balls. Settled the moment everyone scans in.' },
            ].map((s) => (
              <div key={s.n} className="bg-base p-6 lg:p-7 hover:bg-surface-2/40 transition-colors group">
                <div className="font-display text-saffron text-5xl leading-none tnum">{s.n}</div>
                <h3 className="mt-4 font-display text-floodlight text-xl leading-tight">{s.t}</h3>
                <p className="mt-2 text-floodlight/70 text-[14px] leading-relaxed">{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why people stay — short pull quotes ───────────────────────── */}
      <section className="relative bg-base border-b border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ from the field</div>
          <h2 className="display text-floodlight text-5xl lg:text-6xl mb-12">
            People who keep coming back.
          </h2>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                quote: 'Moved to Pune last month, didn’t know a single soul. By week two I had a regular Wednesday badminton group.',
                who: 'Diya Krishnan',
                sport: 'Badminton · Intermediate',
                img: 'https://randomuser.me/api/portraits/women/12.jpg',
              },
              {
                quote: 'I used to spend Sundays texting 15 people to get 8 on the field. Now it’s one button. The app fills the rest.',
                who: 'Aarav Mehta',
                sport: 'Cricket · Pro',
                img: 'https://randomuser.me/api/portraits/men/32.jpg',
              },
              {
                quote: 'The KYC badge is the only reason I joined. I know everyone in the squad is actually who they say they are.',
                who: 'Priya Sharma',
                sport: 'Badminton · Intermediate',
                img: 'https://randomuser.me/api/portraits/women/44.jpg',
              },
            ].map((q) => (
              <article key={q.who} className="card p-6 lg:p-7 relative">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-lime/40 mb-4" fill="currentColor">
                  <path d="M3 21c0-6 4-10 9-12v3c-3 1-5 4-5 6h5v9H3v-6Zm12 0c0-6 4-10 9-12v3c-3 1-5 4-5 6h5v9h-9v-6Z" />
                </svg>
                <p className="text-floodlight/90 text-[15px] leading-relaxed">{q.quote}</p>
                <div className="mt-6 pt-5 border-t border-line flex items-center gap-3">
                  <img src={q.img} alt="" loading="lazy" className="w-10 h-10 rounded-full border border-line object-cover" />
                  <div>
                    <div className="text-floodlight text-sm">{q.who}</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted">{q.sport}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live feed — ticker of fake-real activity ──────────────────── */}
      <section className="relative bg-base border-b border-line overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ network · live</div>
            <h2 className="display text-floodlight text-4xl lg:text-5xl mb-5">
              What’s happening
              <br />
              right now.
            </h2>
            <p className="text-floodlight/75 text-base leading-relaxed">
              The actual activity feed in your city. People opening matches, slots filling, friendlies being announced — minute by minute.
            </p>
          </div>

          <div className="lg:col-span-7 card p-2 overflow-hidden max-h-[28rem]">
            <FeedTicker />
          </div>
        </div>
      </section>

      {/* ── Closing CTA ───────────────────────────────────────────────── */}
      <section className="relative bg-base">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-36 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-5">/ ready</div>
          <h2 className="display text-floodlight text-[14vw] lg:text-[10rem] leading-[0.86]">
            See who’s
            <br />
            <span className="text-lime">around.</span>
          </h2>
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Create free account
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
    </div>
  );
};

/* ── Player card ─────────────────────────────────────────────────────── */

const PlayerCard: React.FC<{ player: typeof PLAYERS[number] }> = ({ player }) => (
  <article className="card p-5 group">
    <div className="flex items-start gap-4">
      <div className="relative flex-shrink-0">
        <img src={player.img} alt={player.name} loading="lazy" className="w-16 h-16 rounded-full border-2 border-line object-cover" />
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-lime border-2 border-base" title="Online now" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-floodlight text-lg truncate">{player.name}</h3>
          <span className="font-mono text-xs text-lime tnum flex-shrink-0">{player.km}km</span>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-muted">{player.handle}</div>
        <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-lime/10 border border-lime/30 text-[10px] font-mono uppercase tracking-wider text-lime">
          {player.sport} · {player.skill}
        </div>
      </div>
    </div>

    <p className="mt-4 text-floodlight/70 text-sm leading-relaxed">{player.bio}</p>

    <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
      <div className="flex items-center gap-3 text-xs">
        <span className="inline-flex items-center gap-1 text-floodlight/80">
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-lime" fill="currentColor">
            <path d="m12 2 3 7 7 .5-5.5 4.5L18 22l-6-4-6 4 1.5-8L2 9.5 9 9z" />
          </svg>
          <span className="tnum">{player.rating}</span>
        </span>
        <span className="text-muted">·</span>
        <span className="text-muted font-mono tnum">{player.matches} matches</span>
      </div>
      <button className="link-athletic text-lime">
        Message →
      </button>
    </div>
  </article>
);

/* ── Auto-scrolling feed ─────────────────────────────────────────────── */

const FeedTicker: React.FC = () => {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 2_400);
    return () => clearInterval(t);
  }, []);

  const items = Array.from({ length: 18 }).map((_, i) => {
    const f = FEED[(i + tick) % FEED.length];
    const minutes = i === 0 ? 'now' : `${i * 2 + (tick % 3)} min`;
    return { ...f, when: i === 0 ? 'now' : minutes, key: `${i}-${tick}` };
  });

  return (
    <div className="overflow-hidden h-[26rem] relative">
      <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-surface to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-surface to-transparent z-10 pointer-events-none" />
      <div className="space-y-1 px-3 py-3 overflow-hidden">
        {items.map((it) => (
          <div
            key={it.key}
            className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-base transition-colors"
            style={{ animation: 'rise-in .5s cubic-bezier(.16,.84,.3,1) both' }}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: it.tone === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
            />
            <div className="flex-1 text-sm text-floodlight">
              <span className="font-mono text-floodlight">{it.who}</span>
              <span className="text-floodlight/75"> {it.what}</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted whitespace-nowrap">{it.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindPlayersPage;
