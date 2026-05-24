import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /partner — Partner with PlayIndia.
   Hero + 4 partnership tracks + contact CTA.
   ========================================================================= */

const TRACKS = [
  {
    code: 'T-01',
    name: 'Stadium & venue owners',
    accent: 'lime',
    pitch: 'Plug your turf, court, club or maidan into the PlayPoints network. We bring weekday occupancy you can’t WhatsApp your way into.',
    perks: [
      'PlayPoints booking engine — by-the-hour or by-the-half',
      'Live capacity dashboard with no-show insurance',
      'Weekly settlement · 0% setup, 5% per booking',
      'Listed in 4 city discovery feeds: Mumbai, Pune, Bengaluru, Delhi',
    ],
    proof: 'Shivaji Park · MIG Club · Andheri Sports Complex',
  },
  {
    code: 'T-02',
    name: 'Tournament organisers',
    accent: 'lime',
    pitch: 'Knock-outs without spreadsheets. Brackets auto-generate, entry fees clear via wallet, prizes are TDS-handled. From 16-player gully cups to state opens.',
    perks: [
      'Bracket engine: knockout, league, double-elim, round-robin',
      'Live scoring + auto-certificates · QR badges',
      'Sponsor placements & ad-revenue split',
      'Prize money disbursed in ≤14 working days',
    ],
    proof: 'Mumbai T20 Premier · Pune Junior Open · BLR Pickleball Cup',
  },
  {
    code: 'T-03',
    name: 'Brands & sponsors',
    accent: 'saffron',
    pitch: 'Don’t buy a banner. Buy access to a verified athletic audience that books pitches and buys gear weekly. Tournament-level, city-level, or pan-India.',
    perks: [
      'Audience segments by sport, skill, city, gender, age',
      'Co-branded tournaments & academy programs',
      'In-app placements with real CTR transparency',
      'Foot-traffic activations at our partner venues',
    ],
    proof: 'Working with regional sportswear, beverage & banking brands',
  },
  {
    code: 'T-04',
    name: 'Coaching academies',
    accent: 'saffron',
    pitch: 'Run your academy on autopilot. Batches, parent updates, monthly fee collection, video review — one operations stack, not five WhatsApp groups.',
    perks: [
      'Academy mode · multi-coach, multi-batch, attendance ledger',
      'Parent portal with weekly progress reports',
      'Automated fee collection & receipts',
      'Verified coach badge boosts inbound by ~3×',
    ],
    proof: 'Khar Gym Cricket Academy · Marine Lines Tennis Centre',
  },
];

const STATS = [
  { v: '1,420+', l: 'PlayPoints listed', s: 'across 4 cities' },
  { v: '₹3.6 Cr', l: 'Disbursed to partners', s: 'in the last 90 days' },
  { v: '46', l: 'Verified academies', s: 'on academy-mode' },
  { v: '12 days', l: 'Avg onboarding', s: 'KYC to live listing' },
];

const PartnerPage = () => {
  const [form, setForm] = useState({ name: '', org: '', email: '', track: '', message: '' });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Partner with PlayIndia — venues, tournaments, brands, academies</title>
        <meta name="description" content="Plug into the PlayIndia network. Stadium owners, tournament organisers, brands, coaching academies — pick your track." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-base/85 via-base/95 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-16 lg:pb-24">
          <div className="chip mb-7">
            <span className="chip-dot" />
            46 new partners joined this quarter
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              Saath
              <br />
              <span className="text-saffron">khelte</span>
              <br />
              hain.
            </h1>
            <p className="lg:col-span-4 text-floodlight/85 text-lg leading-relaxed">
              Four tracks. One contract. Whether you own a turf, organise a league, run a brand or operate an academy — there’s a clean way to plug in. Pick your lane below.
            </p>
          </div>

          {/* Stats strip */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {STATS.map((s, i) => (
              <div key={s.l} className="bg-base p-5 lg:p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  P{String(i + 1).padStart(2, '0')} · {s.s}
                </div>
                <div className="mt-3 font-display tnum text-floodlight text-3xl lg:text-5xl leading-none">{s.v}</div>
                <div className="mt-2 text-floodlight/75 text-sm">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tracks ────────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ four tracks</div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.92]">
                Pick where
                <br />
                you stand.
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              Each track is run by a dedicated partner manager based in Mumbai or Bengaluru. They walk you through onboarding, KYC and first listing — usually inside 12 days.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {TRACKS.map((t) => (
              <article key={t.code} className="card p-7 lg:p-9 relative overflow-hidden group">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                      {t.code} / track
                    </div>
                    <h3 className="mt-2 font-display text-floodlight text-3xl leading-tight">
                      {t.name}
                    </h3>
                  </div>
                  <span
                    className="font-display text-7xl leading-none select-none transition-transform group-hover:translate-x-1"
                    style={{ color: t.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)', opacity: 0.18 }}
                  >
                    {t.code.split('-')[1]}
                  </span>
                </div>

                <p className="mt-5 text-floodlight/80 text-[15px] leading-relaxed">{t.pitch}</p>

                <ul className="mt-6 space-y-2.5">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-floodlight/90">
                      <span
                        className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: t.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-line flex items-center justify-between gap-4">
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                    proof · {t.proof}
                  </div>
                  <a href="#talk" className="inline-flex items-center gap-2 link-athletic text-floodlight">
                    Talk to us
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────────────────────── */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-12 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ from intro to live</div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.92]">
                12 days,
                <br />
                <span className="text-saffron">door-to-door.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              We move at the pace you’d expect from a Mumbai monsoon match — fast when it’s on. Most partners go from first call to live listing inside two weeks.
            </p>
          </div>

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {[
              { d: 'Day 1', t: 'Discovery call', b: '30-min Zoom with a partner manager. Understand your shop, your goals, your numbers.' },
              { d: 'Day 2-4', t: 'KYC + paperwork', b: 'GSTIN, registration certificates, bank account, MoU. We give you a checklist; you upload at your pace.' },
              { d: 'Day 5-9', t: 'Onboarding + dashboards', b: 'Inventory upload (or fixture sheet, or brief). Dashboard training. Settlement schedule set.' },
              { d: 'Day 10-12', t: 'Go live', b: 'Listing flips live in discovery. First bookings within hours typically. We co-monitor the first week.' },
            ].map((s, i) => (
              <li key={s.t} className="bg-surface p-6 lg:p-7 hover:bg-surface-2 transition-colors">
                <div className="font-display tnum text-saffron text-3xl leading-none">0{i + 1}</div>
                <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{s.d}</div>
                <h3 className="mt-1 font-display text-floodlight text-xl">{s.t}</h3>
                <p className="mt-2 text-floodlight/70 text-sm leading-relaxed">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Talk to us / form ─────────────────────────────────────────── */}
      <section id="talk" className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ talk to us</div>
            <h2 className="display text-floodlight text-4xl lg:text-6xl leading-[0.92] mb-6">
              Drop a note.
              <br />
              We reply same day.
            </h2>
            <p className="text-floodlight/75 text-base leading-relaxed">
              Tell us who you are and what you want to plug in. A partner manager from your city writes back within one working day in IST.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { c: 'P1', t: 'partners@playindia.com', s: 'Direct line to the partnerships desk' },
                { c: 'P2', t: '+91 80 4000 1100', s: 'Mon-Sat · 10:00–19:00 IST' },
                { c: 'P3', t: 'Bengaluru HQ · Indiranagar', s: 'Walk-in by appointment · Mon-Fri' },
              ].map((c) => (
                <div key={c.c} className="border border-line rounded-xl p-4 bg-surface/40 hover:border-lime transition-colors">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{c.c} / channel</div>
                  <div className="mt-1 font-display text-floodlight text-lg break-all">{c.t}</div>
                  <div className="mt-1 text-floodlight/70 text-xs">{c.s}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="card p-7 lg:p-10">
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-lime/15 border border-lime/40 flex items-center justify-center mx-auto mb-6">
                    <svg viewBox="0 0 24 24" className="w-8 h-8 text-saffron" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ received</div>
                  <h3 className="font-display text-floodlight text-3xl mb-3">Got it. Catch up soon.</h3>
                  <p className="text-floodlight/70 text-sm max-w-md mx-auto">
                    A partner manager from your city will write back to{' '}
                    <span className="text-floodlight font-mono">{form.email || 'your email'}</span>{' '}
                    within one working day.
                  </p>
                </div>
              ) : (
                <>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-1">/ enquiry</div>
                  <h3 className="font-display text-floodlight text-3xl mb-7">Start the conversation</h3>
                  <form onSubmit={submit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field id="p-name" label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                      <Field id="p-org" label="Organisation" value={form.org} onChange={(v) => setForm({ ...form, org: v })} />
                    </div>
                    <Field id="p-email" label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    <div>
                      <label htmlFor="p-track" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                        Which track?
                      </label>
                      <select
                        id="p-track"
                        required
                        value={form.track}
                        onChange={(e) => setForm({ ...form, track: e.target.value })}
                        className="w-full rounded-lg bg-base border border-line text-floodlight px-4 py-3.5 focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30 transition appearance-none"
                        style={{
                          backgroundImage:
                            'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\' stroke=\'%23caff33\' stroke-width=\'2\'><path d=\'M1 1l5 5 5-5\'/></svg>")',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 1rem center',
                          paddingRight: '2.5rem',
                        }}
                      >
                        <option value="" disabled>Pick a lane…</option>
                        {TRACKS.map((t) => (
                          <option key={t.code} value={t.name}>{t.name}</option>
                        ))}
                        <option value="other">Something else</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="p-message" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                        Tell us what you’re after
                      </label>
                      <textarea
                        id="p-message"
                        rows={6}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="‘Two turfs in Bandra, want to plug into PlayPoints, 60% weekday occupancy gap…’"
                        className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30 transition resize-none"
                      />
                    </div>
                    <button type="submit" className="btn-lime !py-3.5">
                      Send enquiry
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const Field: React.FC<{
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}> = ({ id, label, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={id} className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
      {label}
    </label>
    <input
      id={id}
      type={type}
      required
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30 transition"
    />
  </div>
);

export default PartnerPage;
