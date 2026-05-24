import React, { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /tournaments — public landing for tournament discovery & creation.
   Built like a Sunday sports-page broadsheet: bracket-vibe hero, a live
   tournament grid sourced from Mumbai venues, the operator's toolkit,
   and a CTA for organisers who want to run their own.
   ========================================================================= */

type Status = 'Open' | 'Filling fast' | 'Closing soon' | 'Almost full';

type Tournament = {
  id: string;
  name: string;
  sport: string;
  venue: string;
  city: string;
  dateRange: string;
  entry: number;     // ₹
  prizePool: string; // pre-formatted with ₹
  teamsIn: number;
  teamsCap: number;
  status: Status;
  format: string;
  poster: string;    // unsplash photo id
};

const TOURNAMENTS: Tournament[] = [
  {
    id: 'T-01',
    name: 'Marine Lines T20 League',
    sport: 'Cricket',
    venue: 'Marine Lines Maidan',
    city: 'Mumbai',
    dateRange: '14 Jun — 28 Jun',
    entry: 4500,
    prizePool: '₹ 1,20,000',
    teamsIn: 11,
    teamsCap: 16,
    status: 'Filling fast',
    format: 'T20 · Round robin → Knockouts',
    poster: '1531415074968-036ba1b575da',
  },
  {
    id: 'T-02',
    name: 'Andheri 5-a-side Cup',
    sport: 'Football',
    venue: 'Andheri Sports Complex',
    city: 'Mumbai',
    dateRange: '21 Jun — 22 Jun',
    entry: 2200,
    prizePool: '₹ 45,000',
    teamsIn: 22,
    teamsCap: 24,
    status: 'Closing soon',
    format: '5-a-side · Single elimination',
    poster: '1574629810360-7efbbe195018',
  },
  {
    id: 'T-03',
    name: 'Shivaji Park Kabaddi Friendly',
    sport: 'Kabaddi',
    venue: 'Shivaji Park',
    city: 'Mumbai',
    dateRange: '08 Jun',
    entry: 500,
    prizePool: '₹ 12,000',
    teamsIn: 5,
    teamsCap: 12,
    status: 'Open',
    format: '7-a-side · League day',
    poster: '1517649763962-0c623066013b',
  },
  {
    id: 'T-04',
    name: 'Cooperage Badminton Singles',
    sport: 'Badminton',
    venue: 'Cooperage Indoor Hall',
    city: 'Mumbai',
    dateRange: '15 Jun — 16 Jun',
    entry: 350,
    prizePool: '₹ 18,000',
    teamsIn: 28,
    teamsCap: 32,
    status: 'Filling fast',
    format: 'Singles · Best of 3',
    poster: '1626224583764-f87db24ac4ea',
  },
  {
    id: 'T-05',
    name: 'Khar Gymkhana Tennis Open',
    sport: 'Tennis',
    venue: 'Khar Gymkhana',
    city: 'Mumbai',
    dateRange: '29 Jun — 01 Jul',
    entry: 1200,
    prizePool: '₹ 60,000',
    teamsIn: 6,
    teamsCap: 16,
    status: 'Open',
    format: 'Singles + Doubles · Knockout',
    poster: '1622279457486-62dcc4a431d6',
  },
  {
    id: 'T-06',
    name: 'MIG Club Box Cricket',
    sport: 'Cricket',
    venue: 'MIG Club Bandra',
    city: 'Mumbai',
    dateRange: '07 Jun — 08 Jun',
    entry: 3000,
    prizePool: '₹ 35,000',
    teamsIn: 14,
    teamsCap: 16,
    status: 'Almost full',
    format: '6-a-side · Tape ball',
    poster: '1540747913346-19e32dc3e97e',
  },
];

const SPORT_FILTER = ['All', 'Cricket', 'Football', 'Badminton', 'Tennis', 'Kabaddi'];

const TOOLS = [
  {
    kicker: 'TL-01',
    title: 'Brackets that auto-generate',
    body: 'Pick format (knockout, league, double-elim, round robin → KO). Add teams. The bracket draws itself, reseeds on withdrawals.',
  },
  {
    kicker: 'TL-02',
    title: 'Live scoring & overlays',
    body: 'Score from your phone. Ball-by-ball for cricket, set-by-set for tennis, time-stamped for football. Streamed to the public page.',
  },
  {
    kicker: 'TL-03',
    title: 'Certificates & medals',
    body: 'Auto-issue position certificates with player photo + tournament logo. Print at the ground, share to phones.',
  },
  {
    kicker: 'TL-04',
    title: 'Prize ledger',
    body: 'Entry fees in, prize money out — every rupee shown. Payout to bank when the final whistle blows, no chase.',
  },
  {
    kicker: 'TL-05',
    title: 'Video replays',
    body: 'Plug in a single camera. Auto-clip wickets, goals, key points. Players take their highlight reel home.',
  },
  {
    kicker: 'TL-06',
    title: 'Official refs network',
    body: 'Need an umpire for the semis? Book a verified, paid official from the PlayIndia roster. Insurance included.',
  },
];

const TournamentsPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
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

  const list = useMemo(
    () => (filter === 'All' ? TOURNAMENTS : TOURNAMENTS.filter((t) => t.sport === filter)),
    [filter],
  );

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Tournaments — PlayIndia</title>
        <meta
          name="description"
          content="Run a tournament without the spreadsheets. Brackets auto-generate, live scoring, certificates, prize ledger, video replays. Find one near you or host your own."
        />
      </Head>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-35 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-base/75 via-base/90 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="grain absolute inset-0" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-16 lg:pb-24">
          <div className="flex items-center justify-between mb-10 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
            <span className="chip">
              <span className="chip-dot" />
              Live brackets · {TOURNAMENTS.length} open tournaments
            </span>
            <span className="hidden md:inline-flex items-center gap-3">
              <span>IST {now || '— —'}</span>
              <span className="opacity-30">·</span>
              <span>Season 25/26</span>
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-9 display-tight text-floodlight text-6xl lg:text-[10.5rem] leading-[0.82] rise-in">
              Tournament
              <br />
              organise kar.
              <br />
              <span className="text-saffron">Brackets bhulja.</span>
            </h1>
            <p className="lg:col-span-3 text-floodlight/85 text-lg leading-relaxed self-end rise-in" style={{ animationDelay: '.15s' }}>
              T20 leagues, 5-a-side cups, badminton singles, gully kabaddi —
              run it on rails. PlayIndia draws the bracket, scores ball-by-ball,
              prints the certificates and pays out the prize money.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 rise-in" style={{ animationDelay: '.3s' }}>
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Host a tournament
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <a href="#live" className="btn-ghost !py-4 !px-7">
              Browse open brackets ↓
            </a>
          </div>

          {/* Stat strip */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {[
              { v: '124', l: 'Tournaments this season' },
              { v: '38', l: 'Brackets live this week' },
              { v: '₹ 18.4 L', l: 'Prize money paid · 90 days' },
              { v: '4', l: 'Cities · MUM · PUN · BLR · DEL' },
            ].map((s, i) => (
              <div key={s.l} className="bg-base/60 backdrop-blur p-5 lg:p-7">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  S{String(i + 1).padStart(2, '0')}
                </div>
                <div className="mt-3 font-display tnum text-floodlight text-4xl lg:text-5xl leading-none">{s.v}</div>
                <div className="mt-2 text-floodlight/70 text-sm">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE TOURNAMENT GRID ────────────────────────────────────────── */}
      <section id="live" className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                / open brackets
              </div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl">
                Pick a bracket.
                <br />
                <span className="text-saffron">Pay entry.</span> Play.
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              Filter by sport. Hit the card. Pay your team fee via wallet. The bracket locks the moment the last slot fills — no WhatsApp groups required.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {SPORT_FILTER.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${
                  filter === s
                    ? 'bg-lime text-base border-lime'
                    : 'bg-base text-floodlight border-line hover:border-lime'
                }`}
              >
                {s}
                {s !== 'All' && (
                  <span className="ml-2 font-mono text-[10px] opacity-70">
                    {TOURNAMENTS.filter((t) => t.sport === s).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {list.map((t, i) => (
              <TournamentCard key={t.id} t={t} idx={i} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="text-muted font-mono uppercase tracking-[0.16em]">
              Showing {list.length} of {TOURNAMENTS.length} · Mumbai · all sports
            </div>
            <Link href="/player/tournaments" className="link-athletic text-floodlight">
              See full season calendar →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHAT YOU GET (operator toolkit) ─────────────────────────────── */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ the kit</div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl">
                What you get
                <br />
                when you host.
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              Built by people who&apos;ve hauled stumps to the ground at 6 AM with nine missed calls.
              Every flow here exists because a Sunday morning broke the old way.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {TOOLS.map((f) => (
              <div key={f.kicker} className="bg-surface p-7 lg:p-8 hover:bg-surface-2 transition-colors group">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{f.kicker}</span>
                  <span className="text-saffron opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform">
                    <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M9 5h14v6a7 7 0 0 1-14 0V5Z M9 8H4v2a4 4 0 0 0 5 4 M23 8h5v2a4 4 0 0 1-5 4 M14 19h4v4h-4z M11 26h10" />
                    </svg>
                  </span>
                </div>
                <h3 className="mt-5 font-display text-floodlight text-2xl leading-tight">{f.title}</h3>
                <p className="mt-3 text-floodlight/70 text-[15px] leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RUN YOUR OWN — organiser CTA ─────────────────────────────────── */}
      <section className="relative bg-base border-t border-line overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-base via-base/85 to-base/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-32 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ for organisers</div>
            <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.86]">
              Run your own,
              <br />
              <span className="text-saffron">profit honestly.</span>
            </h2>
            <p className="mt-6 text-floodlight/85 text-lg leading-relaxed max-w-xl">
              Society league, gully cup, college fest, corporate cricket — same dashboard.
              Set entry fee, prize pool, schedule. PlayIndia takes a flat 6% only on the
              entry collected — never on prize money. Everything else is yours.
            </p>

            <ul className="mt-7 grid sm:grid-cols-2 gap-3 max-w-lg">
              {[
                'Flat 6% on entries — never on prize money',
                'Bring your own sponsors, keep 100%',
                'White-label public page with your logo',
                'Refs, scorers, livestream — bookable add-ons',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-floodlight">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-saffron flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/register" className="btn-lime !py-4 !px-7">
                Start your bracket
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </Link>
              <Link href="/contact" className="btn-ghost !py-4 !px-7">
                Talk to ops
              </Link>
            </div>
          </div>

          {/* Mini scoreboard card */}
          <div className="lg:col-span-5">
            <div className="card p-6 lg:p-7 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-saffron/15 blur-3xl rounded-full" />
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">
                / org · sample monthly ledger
              </div>
              <div className="space-y-3">
                {[
                  { l: 'Entries collected · 32 teams', v: '₹ 1,44,000', tone: 'text-floodlight' },
                  { l: 'PlayIndia fee · 6%', v: '— ₹ 8,640', tone: 'text-muted' },
                  { l: 'Refs, scoring, replays', v: '— ₹ 12,500', tone: 'text-muted' },
                  { l: 'Prize pool payout', v: '— ₹ 80,000', tone: 'text-muted' },
                ].map((r) => (
                  <div key={r.l} className="flex items-center justify-between text-sm">
                    <span className="text-floodlight/85">{r.l}</span>
                    <span className={`font-mono tnum ${r.tone}`}>{r.v}</span>
                  </div>
                ))}
                <div className="h-px bg-line my-3" />
                <div className="flex items-end justify-between">
                  <span className="text-floodlight font-display text-lg uppercase">Net to org</span>
                  <span className="font-display text-saffron tnum text-3xl lg:text-4xl">₹ 42,860</span>
                </div>
              </div>
              <div className="mt-5 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                Settled to bank · T+2 after the final
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ─────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-36 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-5">/ toss is in</div>
          <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.9]">
            Bracket draw
            <br />
            <span className="text-saffron">karta hai PlayIndia.</span>
          </h2>
          <p className="mt-8 text-floodlight/80 text-lg max-w-xl mx-auto">
            Enter as a team or host the whole damn season. Either way, the spreadsheet stays closed.
          </p>
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Host a tournament
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link href="/player/tournaments" className="btn-ghost !py-4 !px-7">
              Find one to join
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Tournament card ─────────────────────────────────────────────────── */

const STATUS_TONE: Record<Status, { bg: string; text: string; dot: string }> = {
  'Open':         { bg: 'bg-pitch/15',   text: 'text-pitch',     dot: 'bg-pitch' },
  'Filling fast': { bg: 'bg-lime/15',    text: 'text-saffron',      dot: 'bg-lime' },
  'Closing soon': { bg: 'bg-saffron/15', text: 'text-saffron',   dot: 'bg-saffron' },
  'Almost full':  { bg: 'bg-saffron/20', text: 'text-saffron',   dot: 'bg-saffron' },
};

const TournamentCard: React.FC<{ t: Tournament; idx: number }> = ({ t, idx }) => {
  const pct = Math.round((t.teamsIn / t.teamsCap) * 100);
  const tone = STATUS_TONE[t.status];

  return (
    <article
      className="card overflow-hidden group flex flex-col"
      style={{ animation: `rise-in .7s cubic-bezier(.16,.84,.3,1) ${0.05 + idx * 0.06}s both` }}
    >
      {/* Poster */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={`https://images.unsplash.com/photo-${t.poster}?auto=format&fit=crop&w=1200&q=80`}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/40 to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${tone.bg} ${tone.text} text-[10px] font-mono uppercase tracking-[0.16em]`}>
            <span className={`w-1.5 h-1.5 rounded-full ${tone.dot} animate-pulse`} />
            {t.status}
          </span>
        </div>
        <div className="absolute top-3 right-3 chip !py-1 !px-2.5 !text-[10px]">{t.id}</div>
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-floodlight/80">
            {t.sport}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-floodlight/80">
            {t.dateRange}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-floodlight text-xl leading-tight">{t.name}</h3>
        <p className="mt-1 text-muted text-sm">
          {t.venue} · {t.city}
        </p>
        <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.16em] text-muted">
          {t.format}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Entry</div>
            <div className="font-display tnum text-floodlight text-xl">₹ {t.entry.toLocaleString('en-IN')}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Prize pool</div>
            <div className="font-display tnum text-saffron text-xl">{t.prizePool}</div>
          </div>
        </div>

        {/* Capacity bar */}
        <div className="mt-5">
          <div className="flex items-end justify-between mb-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Teams</span>
            <span className="font-mono text-xs text-floodlight tnum">
              {t.teamsIn} / {t.teamsCap}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-line overflow-hidden">
            <div
              className={`h-full rounded-full ${pct >= 90 ? 'bg-saffron' : 'bg-lime'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
            Closes 48 hrs prior
          </span>
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 link-athletic text-floodlight"
          >
            Enter team
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default TournamentsPage;
