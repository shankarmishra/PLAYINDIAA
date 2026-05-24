import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const AboutPage = () => {
  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>About — PlayIndia</title>
        <meta name="description" content="Why PlayIndia exists, who runs it, and what we’re building for Indian sport." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* Real stadium-at-night photograph */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-base/50 via-base/85 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="chip mb-7">
            <span className="chip-dot" />
            About PlayIndia
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-5xl sm:text-6xl lg:text-7xl leading-[0.9]">
              Built for the
              <br />
              <span className="text-saffron">small clubs</span>
              <br />
              of India.
            </h1>
            <div className="lg:col-span-4 text-floodlight/80 text-lg leading-relaxed">
              <p className="mb-4">
                We started PlayIndia because the corner academy in Surat can’t out-spend a global platform — but they can out-care.
              </p>
              <p>
                Our job is to give them the same operational rail the big guys take for granted, at terms that don’t shut them down.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission stripe ────────────────────────────────────────────── */}
      <section className="relative bg-surface border-y border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ vision</div>
            <h2 className="display text-floodlight text-4xl lg:text-5xl mb-5">
              Every kid with a ball.
              <br />
              Every coach with a fair shot.
            </h2>
            <p className="text-floodlight/75 text-base leading-relaxed">
              India plays everything — gully cricket, kabaddi finals, pickup football at 6am. We’re building the rails so finding a coach, booking a pitch, or selling a bat doesn’t require a corporate logo behind you.
            </p>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ mission</div>
            <h2 className="display text-floodlight text-4xl lg:text-5xl mb-5">
              Connect every part
              <br />
              of the field.
            </h2>
            <p className="text-floodlight/75 text-base leading-relaxed">
              Players, coaches, equipment sellers, delivery partners — one network, lower fees, verified profiles, transparent payouts, real reviews tied to real bookings. No fakes, no inflated stats.
            </p>
          </div>
        </div>
      </section>

      {/* ── Problem grid ──────────────────────────────────────────────── */}
      <section className="relative bg-base border-b border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-3">/ the problem</div>
          <h2 className="display text-floodlight text-4xl lg:text-6xl max-w-3xl mb-12">
            Three friction points we kept hitting ourselves.
          </h2>

          <div className="grid md:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {[
              {
                k: 'P1',
                t: 'Finding a coach',
                b: 'Players hunt across WhatsApp groups and dead Facebook pages. No verification. No availability calendar. Sessions get cancelled with one-line texts.',
              },
              {
                k: 'P2',
                t: 'Buying real kit',
                b: 'Counterfeit Yonex strings, Yeezy stickers on Sundar Sons bats. The honest local store has no way to prove they’re the honest local store.',
              },
              {
                k: 'P3',
                t: 'Running a tournament',
                b: 'Brackets on graph paper. Entry fees on UPI screenshots. Prize money paid out in cash, three weeks late. We’ve all suffered through it.',
              },
            ].map((p) => (
              <div key={p.k} className="bg-base p-7 lg:p-9">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron">{p.k}</div>
                <h3 className="mt-3 font-display text-floodlight text-2xl leading-tight">{p.t}</h3>
                <p className="mt-3 text-floodlight/70 text-[15px] leading-relaxed">{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Differentiators ───────────────────────────────────────────── */}
      <section className="relative bg-surface border-b border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ the difference</div>
          <h2 className="display text-floodlight text-4xl lg:text-6xl max-w-3xl mb-12">
            What you won’t find elsewhere.
          </h2>

          <div className="grid lg:grid-cols-2 gap-5">
            <DiffCard
              n="01"
              title="KYC, every time."
              body="Coaches pass Aadhaar + face match. Stores submit GST + shop license. Delivery partners verify vehicle RC + insurance. The badge means something."
              accent="lime"
            />
            <DiffCard
              n="02"
              title="Reviews tied to bookings."
              body="You can’t leave a review unless you actually booked. Tournament results post automatically. No paid endorsements, no fake five-star sweeps."
              accent="lime"
            />
            <DiffCard
              n="03"
              title="One profile, every role."
              body="Today’s player can be tomorrow’s tournament organiser. The same account flips between hats without re-onboarding."
              accent="saffron"
            />
            <DiffCard
              n="04"
              title="Honest economics."
              body="Lower take rates than the global platforms. We publish them on the partner page. Payouts settle weekly without follow-up calls."
              accent="saffron"
            />
          </div>
        </div>
      </section>

      {/* ── Founders pull quote ───────────────────────────────────────── */}
      <section className="relative bg-base border-b border-line">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 py-20 lg:py-28">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-6">/ from the founders</div>
          <blockquote className="display-tight text-floodlight text-3xl lg:text-5xl leading-tight">
            “We started PlayIndia after a kids’ U-14 final got called off because the only verified ref in the city was busy. There’s no reason that should be a thing in 2026. Half this product is just <span className="text-saffron">making the boring stuff actually work</span>.”
          </blockquote>
          <div className="mt-8 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-saffron font-display text-base flex items-center justify-center">P</span>
            <div className="text-sm">
              <div className="text-floodlight">The PlayIndia founding team</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mt-0.5">Bengaluru · Mumbai · remote</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="display text-floodlight text-5xl lg:text-6xl leading-[0.9]">
            Join the
            <br />
            <span className="text-saffron">league.</span>
          </h2>
          <p className="mt-6 text-floodlight/75 text-lg max-w-xl mx-auto">
            One profile gets you onto every rail — player, coach, store or delivery. Pick where you stand; you can switch later.
          </p>
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Pick your role
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
            <Link href="/contact" className="btn-ghost !py-4 !px-7">
              Talk to the team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const DiffCard: React.FC<{ n: string; title: string; body: string; accent: 'lime' | 'saffron' }> = ({ n, title, body, accent }) => (
  <article className="card p-7 lg:p-9 group">
    <div className="flex items-start justify-between gap-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        {n} / difference
      </div>
      <span
        className="font-display text-6xl leading-none select-none"
        style={{ color: accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)', opacity: 0.16 }}
      >
        {n}
      </span>
    </div>
    <h3 className="mt-3 font-display text-floodlight text-3xl leading-tight">{title}</h3>
    <p className="mt-3 text-floodlight/75 text-[15px] leading-relaxed">{body}</p>
  </article>
);

export default AboutPage;
