import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /3d-experience — 3D experience showcase.
   Hero with rotating CSS animation. 3 use-case cards. "Coming Q2 2026".
   ========================================================================= */

const USES = [
  {
    code: '3D-01',
    name: 'Training visualisation',
    accent: 'lime',
    pitch:
      'Watch your bowling action from 6 angles, your tennis serve from over the head, your kabaddi raid in slow-mo from above. Coaches mark frames; players replay.',
    bullets: [
      'Auto-skeleton tracking from phone video',
      'Side-by-side compare with pro reference',
      'Frame-by-frame coach annotations',
      'Shareable clips to squad chat',
    ],
  },
  {
    code: '3D-02',
    name: 'Equipment AR try-on',
    accent: 'saffron',
    pitch:
      'Hold up your phone, see a Yonex Astrox 99 land in your hand. Bat handle thickness, glove fit, jersey size — all rotated, all 3D, before you buy.',
    bullets: [
      'AR try-on for bats, gloves, jerseys, paddles',
      'Real dimensions overlaid on your hand / body',
      'Compare two products side-by-side',
      'One-tap add to cart from the AR view',
    ],
  },
  {
    code: '3D-03',
    name: 'Virtual coaching room',
    accent: 'lime',
    pitch:
      'Your coach in Bengaluru drawing the field placement, you in Surat seeing it rotate in 3D on your phone. Tactics rooms that don’t need everyone on the same maidan.',
    bullets: [
      '3D field templates for all 12 sports',
      'Multi-coach drawing with player markers',
      'Recorded sessions saved to your locker',
      'Works offline once a session is downloaded',
    ],
  },
];

const Experience3DPage = () => {
  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>3D experience — PlayIndia (coming Q2 2026)</title>
        <meta name="description" content="3D training visualisation, AR equipment try-on, virtual coaching rooms. Coming to PlayIndia in Q2 2026." />
        <style>{`
          @keyframes float-rotate-y {
            0%, 100% { transform: perspective(800px) rotateY(0deg) rotateX(8deg) translateY(0); }
            50%      { transform: perspective(800px) rotateY(180deg) rotateX(8deg) translateY(-12px); }
          }
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to   { transform: rotate(360deg); }
          }
          @keyframes float-up {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-14px); }
          }
        `}</style>
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="grain absolute inset-0" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-16 lg:pb-28">
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <span className="chip">
              <span className="chip-dot" />
              In the lab
            </span>
            <span
              className="chip"
              style={{
                background: 'rgba(255,107,53,0.10)',
                color: 'var(--color-saffron)',
                borderColor: 'rgba(255,107,53,0.40)',
              }}
            >
              Coming Q2 2026
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <h1 className="display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
                Sport,
                <br />
                in <span className="text-saffron">3D.</span>
                <br />
                On your phone.
              </h1>
              <p className="mt-7 text-floodlight/85 text-lg lg:text-xl max-w-xl leading-relaxed">
                We’re building 3D into PlayIndia — for training playback, equipment try-on, and tactics rooms that don’t need everyone on the same maidan. The first beta lands in your app in Q2 2026.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="#uses" className="btn-lime">
                  See what’s coming
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                <Link href="#waitlist" className="btn-ghost">
                  Join the beta waitlist
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <span><span className="text-saffron">12</span> sports modelled</span>
                <span className="opacity-30">·</span>
                <span><span className="text-saffron">6</span> studios partnered</span>
                <span className="opacity-30">·</span>
                <span><span className="text-saffron">240</span> on waitlist</span>
              </div>
            </div>

            {/* Right — rotating CSS scene */}
            <div className="lg:col-span-5">
              <RotatingScene />
            </div>
          </div>
        </div>
      </section>

      {/* ── Use cases ─────────────────────────────────────────────────── */}
      <section id="uses" className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ three use-cases</div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.92]">
                What 3D
                <br />
                actually does.
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              We’re not adding 3D for novelty. Each of these is a concrete workflow our coaches and stores have been asking for since the day we started.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {USES.map((u, i) => (
              <article key={u.code} className="card p-7 lg:p-8 group">
                <div className="flex items-start justify-between">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{u.code}</div>
                  <span
                    className="font-display text-5xl leading-none select-none"
                    style={{ color: u.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)', opacity: 0.18 }}
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-floodlight text-2xl leading-tight">{u.name}</h3>
                <p className="mt-3 text-floodlight/75 text-[15px] leading-relaxed">{u.pitch}</p>

                <ul className="mt-6 space-y-2.5">
                  {u.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-floodlight/85">
                      <span
                        className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: u.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech behind ───────────────────────────────────────────────── */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ under the hood</div>
              <h2 className="display text-floodlight text-5xl lg:text-7xl leading-[0.92]">
                Phone-first.
                <br />
                Coach-tested.
              </h2>
              <p className="mt-5 text-floodlight/80 text-lg leading-relaxed max-w-xl">
                Everything runs on your phone. No headset, no PC, no extra hardware. We tested with academies in Pune and Bengaluru through 2025 before deciding it was good enough to ship.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-4">
                {[
                  { k: 'pose detection', v: 'On-device · MediaPipe' },
                  { k: 'AR rendering', v: 'WebGPU · 60 fps target' },
                  { k: '3D assets', v: 'GLB · under 4MB each' },
                  { k: 'offline mode', v: 'Last 14 days cached' },
                ].map((t) => (
                  <div key={t.k} className="border border-line rounded-xl p-4 bg-base/40">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{t.k}</div>
                    <div className="mt-1 text-floodlight text-sm">{t.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <RotatingScene variant="ball" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Waitlist CTA ──────────────────────────────────────────────── */}
      <section id="waitlist" className="relative bg-base border-t border-line overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 py-24 lg:py-32 text-center">
          <div className="chip mb-7 mx-auto" style={{ background: 'rgba(255,107,53,0.10)', color: 'var(--color-saffron)', borderColor: 'rgba(255,107,53,0.40)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
            Coming Q2 2026
          </div>
          <h2 className="display text-floodlight text-[12vw] lg:text-[8rem] leading-[0.86]">
            Be first
            <br />
            <span className="text-saffron">on-pitch.</span>
          </h2>
          <p className="mt-8 text-floodlight/80 text-lg max-w-xl mx-auto">
            We open the beta to 1,000 players, 200 coaches and 50 stores. Drop your email — we work down the list city by city.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('You’re on the waitlist (mock). Real signup uses your PlayIndia account.');
            }}
            className="mt-10 max-w-xl mx-auto flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              placeholder="you@playindia.com"
              className="flex-1 rounded-full bg-base border border-line text-floodlight placeholder:text-muted px-5 py-4 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
            />
            <button type="submit" className="btn-lime !py-4 !px-6 justify-center">
              Join waitlist
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </form>
          <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            no spam · one launch email · unsubscribe in one tap
          </div>
        </div>
      </section>
    </div>
  );
};

/* ── Rotating CSS scene ──────────────────────────────────────────────── */

const RotatingScene: React.FC<{ variant?: 'cube' | 'ball' }> = ({ variant = 'cube' }) => (
  <div className="relative aspect-square w-full max-w-md mx-auto">
    {/* Glow */}
    <div className="absolute inset-0 bg-lime/10 rounded-full blur-3xl" aria-hidden="true" />

    {/* Outer ring */}
    <div
      className="absolute inset-4 rounded-full border border-lime/30"
      style={{ animation: 'spin-slow 22s linear infinite' }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 rounded-full bg-lime shadow-[0_0_14px_rgba(202,255,51,0.9)]" />
    </div>

    {/* Mid ring */}
    <div
      className="absolute inset-12 rounded-full border border-saffron/30"
      style={{ animation: 'spin-slow 14s linear infinite reverse' }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-1.5 h-1.5 rounded-full bg-saffron shadow-[0_0_10px_rgba(255,107,53,0.9)]" />
    </div>

    {/* Inner cube / ball */}
    <div
      className="absolute inset-1/4 flex items-center justify-center"
      style={{ animation: variant === 'cube' ? 'float-rotate-y 7s ease-in-out infinite' : 'float-up 5s ease-in-out infinite' }}
    >
      {variant === 'cube' ? (
        <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 border-2 border-lime bg-lime/10 rounded-xl" />
          <div className="absolute inset-3 border border-lime/40 rounded-lg" />
          <div className="absolute inset-0 flex items-center justify-center font-display text-saffron text-4xl">PI</div>
        </div>
      ) : (
        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-lime via-lime-dim to-pitch border-4 border-lime shadow-[0_0_60px_-10px_rgba(202,255,51,0.6)]">
          <div className="absolute inset-2 rounded-full border-2 border-base/60" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-base/40" />
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-base/40" />
        </div>
      )}
    </div>

    {/* Floating data chips */}
    <div className="absolute top-6 left-2 px-2.5 py-1 rounded-md border border-line bg-base/80 backdrop-blur font-mono text-[10px] uppercase tracking-wider text-saffron">
      tracking · 60fps
    </div>
    <div className="absolute bottom-6 right-2 px-2.5 py-1 rounded-md border border-line bg-base/80 backdrop-blur font-mono text-[10px] uppercase tracking-wider text-saffron">
      ar · on-device
    </div>
    <div className="absolute top-1/2 -translate-y-1/2 right-0 px-2.5 py-1 rounded-md border border-line bg-base/80 backdrop-blur font-mono text-[10px] uppercase tracking-wider text-floodlight">
      pose · ok
    </div>
  </div>
);

export default Experience3DPage;
