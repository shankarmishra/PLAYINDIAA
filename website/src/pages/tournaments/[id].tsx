import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

/* =========================================================================
   /tournaments/[id] — tournament detail page.
   Hero with status + dates + prize pool, register CTA, stats row,
   bracket preview, rules, schedule by round, registered teams list,
   sponsors strip, organiser footer with past tournaments.
   Renders the same demo tournament for any id.
   ========================================================================= */

const T = {
  id: 'marine-lines-t20',
  name: 'Marine Lines T20 League',
  sport: 'Cricket',
  format: 'T20 · Round robin → Knockouts',
  dates: '14 Jun — 28 Jun · 2026',
  venue: 'Marine Lines Maidan',
  city: 'Mumbai',
  prizePool: 120000,
  entry: 4500,
  teamsIn: 11,
  teamsCap: 16,
  status: 'Filling fast' as const,
  organiser: 'Marine Lines Sports Club',
  organiserSeed: 'MarineLines',
};

const TEAMS = [
  { name: 'Shivaji Park Strikers',     captain: 'Aarav Mehta',     members: 14, seed: 'Aarav' },
  { name: 'Bandra Boys XI',            captain: 'Imran Khan',      members: 13, seed: 'Imran' },
  { name: 'Cooperage Cobras',          captain: 'Rohit Kamble',    members: 15, seed: 'Rohit' },
  { name: 'Andheri Avengers',          captain: 'Siddharth Joshi', members: 14, seed: 'Siddharth' },
  { name: 'MIG Mavericks',             captain: 'Vikram Joshi',    members: 13, seed: 'Vikram' },
  { name: 'Dadar Daredevils',          captain: 'Rohan Patil',     members: 14, seed: 'RohanP' },
  { name: 'Marine Drive Mariners',     captain: 'Kabir Singh',     members: 15, seed: 'Kabir' },
  { name: 'Khar Knights',              captain: 'Aman Verma',      members: 14, seed: 'Aman' },
  { name: 'Mahalakshmi Maidan XI',     captain: 'Sahil Doshi',     members: 13, seed: 'Sahil' },
  { name: 'Colaba Cricketing Co.',     captain: 'Mehek Iyer',      members: 14, seed: 'Mehek' },
];

const SCHEDULE_ROUNDS = [
  { round: 'League · Match Day 1', when: 'Sat 14 Jun · 9:00 AM IST',  matches: '4 matches · two grounds' },
  { round: 'League · Match Day 2', when: 'Sun 15 Jun · 9:00 AM IST',  matches: '4 matches · two grounds' },
  { round: 'League · Match Day 3', when: 'Sat 21 Jun · 9:00 AM IST',  matches: '4 matches · two grounds' },
  { round: 'Quarter-finals',       when: 'Wed 25 Jun · 7:30 PM IST',  matches: 'Top 8 · floodlit · 2 matches /day' },
  { round: 'Semi-finals',          when: 'Thu 26 Jun · 7:30 PM IST',  matches: 'Top 4 · floodlit' },
  { round: 'Final + 3rd-place',    when: 'Sat 28 Jun · 6:00 PM IST',  matches: 'Trophy night · prize distribution after' },
];

const RULES = [
  'T20 format · 20 overs per side · 4 fielders inside 30 yards through innings',
  'Max 5 overs per bowler · 1.5 hr per innings strict',
  'White ball · red Kookaburra for knockouts',
  'No DRS · umpire call final · ICC playing conditions otherwise',
  'Substitutes allowed but cannot bat or bowl',
  'Forfeit if 9 players not present 15 min before toss',
  'Wallet pre-funding required for entry · refund window 7 days before opener',
  'Prize money credited to captain wallet within 24h of final · TDS deducted as per IT Act',
];

const SPONSORS = [
  { name: 'Cosco India',     tagline: 'Official ball partner',     letter: 'C' },
  { name: 'SS Cricket',      tagline: 'Bat & glove partner',       letter: 'SS' },
  { name: 'Nivia Sports',    tagline: 'Apparel partner',           letter: 'N' },
  { name: 'Sukhad Sports',   tagline: 'Pitch & ground partner',    letter: 'SS' },
];

const PAST_BY_ORG = [
  { name: 'Marine Lines T20 · Winter 2025', when: 'Dec 2025', prize: '₹ 80,000', winner: 'Bandra Boys XI' },
  { name: 'Marine Lines T10 Carnival',       when: 'Aug 2025', prize: '₹ 35,000', winner: 'Cooperage Cobras' },
  { name: 'Marine Lines Tape-Ball Cup',      when: 'May 2025', prize: '₹ 20,000', winner: 'Shivaji Park Strikers' },
];

const TournamentDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const spotsLeft = T.teamsCap - T.teamsIn;

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>{T.name} — PlayIndia Tournaments</title>
        <meta
          name="description"
          content={`${T.name} · ${T.format} · Prize pool ₹${T.prizePool.toLocaleString('en-IN')}. ${T.teamsIn}/${T.teamsCap} teams in. Register before slots fill.`}
        />
      </Head>

      <Hero spotsLeft={spotsLeft} />

      <div className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-14">
            <BracketPreview />
            <RulesSection />
            <ScheduleByRound />
            <TeamsList />
          </div>
          <aside className="lg:col-span-4 space-y-6">
            <RegisterWidget />
            <OrganiserCard />
          </aside>
        </div>
      </div>

      <SponsorsStrip />
      <PastByOrganiser />
      <Breadcrumb id={String(id || T.id)} />
    </div>
  );
};

/* ── Hero ────────────────────────────────────────────────────────────── */
const Hero: React.FC<{ spotsLeft: number }> = ({ spotsLeft }) => (
  <section className="relative overflow-hidden border-b border-line">
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=2400&q=85"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-30 scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-base/30 via-base/65 to-base/95" />
    </div>
    <div className="floodlight absolute inset-0" aria-hidden="true" />
    <div className="pitch-grid absolute inset-0 opacity-25" aria-hidden="true" />
    <div className="grain absolute inset-0" aria-hidden="true" />

    <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-12 lg:pt-16 pb-12 lg:pb-16">
      <Link href="/tournaments" className="link-athletic text-floodlight inline-flex items-center gap-2 mb-8">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M19 12H5m6 6-6-6 6-6" />
        </svg>
        All brackets
      </Link>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="chip">{T.sport}</span>
        <span className="chip">{T.format}</span>
        <span className="chip text-saffron">
          <span className="chip-dot" />
          {T.status}
        </span>
      </div>

      <h1 className="display-tight text-floodlight text-5xl lg:text-6xl rise-in max-w-5xl">
        {T.name}.
      </h1>

      <div className="mt-5 text-floodlight/85 text-lg lg:text-xl flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="font-mono tnum">{T.dates}</span>
        <span className="opacity-30">·</span>
        <span>{T.venue}, {T.city}</span>
      </div>

      <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
        <StatCell label="Prize pool" value={`₹ ${T.prizePool.toLocaleString('en-IN')}`} accent />
        <StatCell label="Teams in" value={`${T.teamsIn} / ${T.teamsCap}`} />
        <StatCell label="Spots left" value={String(spotsLeft)} />
        <StatCell label="Entry fee" value={`₹ ${T.entry.toLocaleString('en-IN')}`} />
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a href="#register" className="btn-lime !py-4 !px-7">
          Register team
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </a>
        <button className="btn-ghost !py-4 !px-7">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" />
          </svg>
          Share bracket
        </button>
        <button className="btn-ghost !py-4 !px-7">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          Save
        </button>
      </div>
    </div>
  </section>
);

const StatCell: React.FC<{ label: string; value: string; accent?: boolean }> = ({ label, value, accent }) => (
  <div className="bg-base/60 backdrop-blur p-5 lg:p-6">
    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{label}</div>
    <div className={`mt-3 font-display tnum text-3xl lg:text-4xl leading-none ${accent ? 'text-saffron' : 'text-floodlight'}`}>
      {value}
    </div>
  </div>
);

/* ── Bracket preview (decorative svg-like) ──────────────────────────── */
const BracketPreview: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ knockout draw</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-7">
      Bracket <span className="text-saffron">khinchi gayi</span>.
    </h2>

    <div className="card p-6 lg:p-8 overflow-x-auto">
      <div className="min-w-[640px] grid grid-cols-4 gap-6 items-stretch">
        {/* Quarters */}
        <div className="space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-2">Quarters · Wed 7:30 PM</div>
          {['Shivaji Park · Bandra Boys', 'Cooperage · Andheri', 'MIG · Dadar', 'Marine Drive · Khar'].map((m) => (
            <div key={m} className="border border-line rounded-lg p-3 bg-surface text-xs font-mono">
              <div className="text-floodlight leading-snug">{m.split(' · ')[0]}</div>
              <div className="text-muted text-[10px] my-1">vs</div>
              <div className="text-floodlight leading-snug">{m.split(' · ')[1]}</div>
            </div>
          ))}
        </div>
        {/* Semis */}
        <div className="flex flex-col justify-around space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-2">Semis · Thu 7:30 PM</div>
          {['Winner Q1 · Winner Q2', 'Winner Q3 · Winner Q4'].map((m) => (
            <div key={m} className="border border-saffron/40 rounded-lg p-3 bg-saffron/5 text-xs font-mono text-floodlight leading-snug">
              {m}
            </div>
          ))}
        </div>
        {/* Final */}
        <div className="flex flex-col justify-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-2">Final · Sat 6:00 PM</div>
          <div className="border-2 border-lime rounded-lg p-4 bg-lime/10 text-xs font-mono text-floodlight leading-snug">
            Semi 1 winner
            <div className="text-muted text-[10px] my-1">vs</div>
            Semi 2 winner
          </div>
        </div>
        {/* Trophy */}
        <div className="flex flex-col items-center justify-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron mb-2">Champion</div>
          <div className="w-20 h-20 rounded-full bg-saffron/10 border-2 border-saffron flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-10 h-10 text-saffron" fill="currentColor">
              <path d="M7 4h10v2h3v3a4 4 0 0 1-4 4 5 5 0 0 1-4 3v2h3v2H9v-2h3v-2a5 5 0 0 1-4-3 4 4 0 0 1-4-4V6h3V4Zm10 4v3a2 2 0 0 0 2-2V8h-2ZM5 8v1a2 2 0 0 0 2 2V8H5Z" />
            </svg>
          </div>
          <div className="mt-3 font-display text-floodlight text-sm">₹ 60,000</div>
          <div className="text-[10px] font-mono text-muted">+ trophy</div>
        </div>
      </div>
    </div>
  </section>
);

/* ── Rules ───────────────────────────────────────────────────────────── */
const RulesSection: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ rules</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-7">
      Niyam <span className="text-saffron">simple hain</span>.
    </h2>
    <div className="card p-6 lg:p-8">
      <ul className="space-y-3.5">
        {RULES.map((r, i) => (
          <li key={r} className="flex items-start gap-4">
            <span className="font-display tnum text-saffron text-sm w-8 flex-shrink-0 pt-0.5">
              R{String(i + 1).padStart(2, '0')}
            </span>
            <span className="text-floodlight/85 text-[15px] leading-relaxed">{r}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── Schedule by round ───────────────────────────────────────────────── */
const ScheduleByRound: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ schedule</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-7">
      Round <span className="text-saffron">by round</span>.
    </h2>

    <div className="space-y-3">
      {SCHEDULE_ROUNDS.map((r, i) => (
        <article key={r.round} className="card p-5 lg:p-6 grid sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-1 font-display tnum text-saffron text-3xl">
            {String(i + 1).padStart(2, '0')}
          </div>
          <div className="sm:col-span-5">
            <div className="font-display text-floodlight text-lg leading-tight">{r.round}</div>
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted mt-1">{r.matches}</div>
          </div>
          <div className="sm:col-span-6 font-mono tnum text-floodlight text-sm sm:text-right">
            {r.when}
          </div>
        </article>
      ))}
    </div>
  </section>
);

/* ── Teams list ──────────────────────────────────────────────────────── */
const TeamsList: React.FC = () => (
  <section>
    <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ registered</div>
        <h2 className="display text-floodlight text-4xl lg:text-5xl">
          {T.teamsIn} teams <span className="text-saffron">in</span>.
        </h2>
      </div>
      <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-muted">
        {T.teamsCap - T.teamsIn} spots left · roster locks 13 Jun midnight
      </div>
    </div>
    <div className="grid sm:grid-cols-2 gap-3">
      {TEAMS.map((t, i) => (
        <article key={t.name} className="card p-4 flex items-center gap-3">
          <div className="font-display tnum text-muted text-sm w-7 flex-shrink-0">
            {String(i + 1).padStart(2, '0')}
          </div>
          <img
            src={`https://api.dicebear.com/9.x/personas/svg?seed=${t.seed}&backgroundColor=ffffff`}
            alt={t.captain}
            className="w-10 h-10 rounded-xl border border-line bg-surface-2 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="font-display text-floodlight text-sm leading-tight truncate">{t.name}</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-muted mt-0.5 truncate">
              Capt · {t.captain}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="font-mono tnum text-floodlight text-sm">{t.members}</div>
            <div className="text-[9px] font-mono text-muted">players</div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

/* ── Register widget (right rail) ────────────────────────────────────── */
const RegisterWidget: React.FC = () => {
  const left = T.teamsCap - T.teamsIn;
  return (
    <div id="register" className="lg:sticky lg:top-24">
      <div className="card p-6 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-lime/15 blur-3xl rounded-full" />
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-4 inline-flex items-center gap-2">
          <span className="chip-dot" />
          {T.status}
        </div>
        <div className="font-display text-floodlight text-2xl mb-1">Registration open</div>
        <div className="text-sm text-muted">{left} spots remain — bhej do nomination form aaj.</div>

        <div className="mt-5 h-2 bg-base rounded-full overflow-hidden">
          <div
            className="h-full bg-saffron"
            style={{ width: `${(T.teamsIn / T.teamsCap) * 100}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-muted">
          <span>{T.teamsIn} in</span>
          <span>{T.teamsCap} cap</span>
        </div>

        <div className="mt-6 space-y-2 text-sm">
          <div className="flex items-center justify-between text-floodlight/80">
            <span>Team entry</span>
            <span className="font-mono tnum">₹ {T.entry.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex items-center justify-between text-floodlight/80">
            <span>Refundable deposit</span>
            <span className="font-mono tnum">₹ 1,000</span>
          </div>
          <div className="flex items-center justify-between text-floodlight/80">
            <span>Per player insurance</span>
            <span className="font-mono tnum">₹ 50</span>
          </div>
        </div>

        <button className="btn-lime !w-full justify-center !py-3.5 mt-6">
          Register team
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </button>
        <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted text-center mt-3">
          Refund window · 7 days before opener
        </p>
      </div>
    </div>
  );
};

const OrganiserCard: React.FC = () => (
  <div className="card p-6">
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ organiser</div>
    <div className="flex items-center gap-3">
      <img
        src={`https://api.dicebear.com/9.x/personas/svg?seed=${T.organiserSeed}&backgroundColor=ffffff`}
        alt={T.organiser}
        className="w-12 h-12 rounded-xl border border-line bg-surface-2"
      />
      <div className="flex-1 min-w-0">
        <div className="font-display text-floodlight text-sm leading-tight">{T.organiser}</div>
        <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted mt-0.5">
          14 tournaments · since 2021
        </div>
      </div>
    </div>
    <p className="mt-4 text-floodlight/80 text-sm leading-relaxed">
      Local cricket club running maidan tournaments since 1968. Pay-outs are clean,
      umpires are paid, tea breaks are honest.
    </p>
    <Link href="/contact" className="link-athletic text-floodlight mt-4 inline-flex items-center gap-2">
      Contact organiser →
    </Link>
  </div>
);

/* ── Sponsors strip ──────────────────────────────────────────────────── */
const SponsorsStrip: React.FC = () => (
  <section className="relative bg-surface border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-6 text-center">
        / powered by
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
        {SPONSORS.map((s) => (
          <div key={s.name} className="bg-base p-6 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-floodlight text-lime font-display text-xl mb-3">
              {s.letter}
            </div>
            <div className="font-display text-floodlight text-sm">{s.name}</div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted mt-1">{s.tagline}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PastByOrganiser: React.FC = () => (
  <section className="relative bg-base border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
      <div className="grid lg:grid-cols-12 gap-8 items-end mb-8">
        <div className="lg:col-span-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ archive</div>
          <h2 className="display text-floodlight text-4xl lg:text-5xl">
            Past by <span className="text-saffron">same organiser</span>.
          </h2>
        </div>
        <p className="lg:col-span-4 text-floodlight/75 text-sm">
          Track record speaks. Below: 3 most recent brackets from {T.organiser}.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {PAST_BY_ORG.map((p) => (
          <article key={p.name} className="card p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">{p.when}</div>
            <h3 className="font-display text-floodlight text-xl leading-tight mb-4">{p.name}</h3>
            <div className="flex items-center justify-between pt-4 border-t border-line text-sm">
              <span className="text-muted">Winner</span>
              <span className="font-mono text-floodlight">{p.winner}</span>
            </div>
            <div className="flex items-center justify-between mt-2 text-sm">
              <span className="text-muted">Prize</span>
              <span className="font-mono tnum text-saffron">{p.prize}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Breadcrumb: React.FC<{ id: string }> = ({ id }) => (
  <div className="bg-surface border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
      Home / Tournaments / <span className="text-floodlight">{id}</span>
    </div>
  </div>
);

export default TournamentDetailPage;
