import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /how-it-works — step-by-step walkthrough per role, with a sticky tab bar.
   ========================================================================= */

type Step = { n: string; title: string; body: string };

const FLOWS: Record<string, { label: string; accent: 'lime' | 'saffron'; tagline: string; steps: Step[] }> = {
  player: {
    label: 'Player',
    accent: 'lime',
    tagline: 'From sign-up to first booked session — under 8 minutes.',
    steps: [
      { n: '01', title: 'Sign up free', body: 'Email or mobile. No KYC unless you’re organising tournaments.' },
      { n: '02', title: 'Pick your sports', body: 'Tell us what you play and your skill band. We use it for match-making.' },
      { n: '03', title: 'Find a coach or a pitch', body: 'Filter by sport, distance, rating, price. Calendar shows actual availability.' },
      { n: '04', title: 'Pay & confirm', body: 'UPI, cards, wallet. Funds held; coach is paid after the session.' },
      { n: '05', title: 'Show up, log it', body: 'Coach marks attendance. Your performance ledger updates automatically.' },
    ],
  },
  coach: {
    label: 'Coach',
    accent: 'lime',
    tagline: 'KYC once, set your hours, get bookings.',
    steps: [
      { n: '01', title: 'Apply with documents', body: 'Aadhaar + face match. Coaching certificates if you have them.' },
      { n: '02', title: 'Get verified (typically 24h)', body: 'Manual review by our team. We never auto-approve.' },
      { n: '03', title: 'Set up your calendar', body: 'Working hours, session lengths, group vs 1-on-1, prices.' },
      { n: '04', title: 'Run sessions', body: 'Mark attendance in two taps. Parents can see weekly notes.' },
      { n: '05', title: 'Get paid weekly', body: 'Settlement every Monday. Statement breaks down sessions, tips and refunds.' },
    ],
  },
  store: {
    label: 'Store',
    accent: 'saffron',
    tagline: 'List your shop, take orders the same day.',
    steps: [
      { n: '01', title: 'Register your shop', body: 'GST + shop license. We verify both before activation.' },
      { n: '02', title: 'List inventory', body: 'Bulk-upload via CSV or add items by hand. Photos, prices, stock counts.' },
      { n: '03', title: 'Turn on delivery', body: 'Use your own delivery boys or the PlayIndia network. Set zones and fees.' },
      { n: '04', title: 'Promote', body: 'Sponsored placements, flash sales, loyalty tiers — set budgets, see returns daily.' },
      { n: '05', title: 'Settle', body: 'Daily ledger, weekly bank transfer. Refunds and returns auto-reconciled.' },
    ],
  },
  delivery: {
    label: 'Delivery',
    accent: 'saffron',
    tagline: 'Pick orders, ride, get paid weekly.',
    steps: [
      { n: '01', title: 'Apply', body: 'Aadhaar + vehicle RC + insurance. We verify each.' },
      { n: '02', title: 'Set your shifts', body: 'Days and hours you’re available. Network respects them.' },
      { n: '03', title: 'Accept pickups', body: 'Orders appear in your zone. Accept or pass. Route is optimised end-to-end.' },
      { n: '04', title: 'Deliver', body: 'Drop confirmation in-app. Tips show in your ledger immediately.' },
      { n: '05', title: 'Get paid every Monday', body: 'Earnings + tips + bonuses, settled to your bank.' },
    ],
  },
};

const HowItWorksPage: React.FC = () => {
  const [active, setActive] = useState<keyof typeof FLOWS>('player');
  const flow = FLOWS[active];

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>How it works — PlayIndia</title>
        <meta name="description" content="A walkthrough of every PlayIndia flow, by role." />
      </Head>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Real badminton shuttle photograph */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-base/60 via-base/90 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-14">
          <div className="chip mb-7">
            <span className="chip-dot" />
            How it works
          </div>
          <h1 className="display-tight text-floodlight text-5xl sm:text-6xl lg:text-7xl leading-[0.9]">
            Five steps.
            <br />
            One <span className="text-saffron">whistle.</span>
          </h1>
          <p className="mt-6 text-floodlight/75 text-lg max-w-2xl">
            Pick the role you’re joining as. Each flow is short by design — anything that takes more than 10 minutes is a bug in our book.
          </p>
        </div>
      </section>

      {/* Role tabs */}
      <section className="sticky top-16 z-30 bg-base/90 backdrop-blur-md border-y border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex gap-1 overflow-x-auto">
          {(Object.keys(FLOWS) as Array<keyof typeof FLOWS>).map((k) => {
            const f = FLOWS[k];
            const on = k === active;
            return (
              <button
                key={k}
                onClick={() => setActive(k)}
                className={`relative px-5 py-4 font-display uppercase tracking-wider text-sm transition-colors whitespace-nowrap ${
                  on ? (f.accent === 'lime' ? 'text-saffron' : 'text-saffron') : 'text-muted hover:text-floodlight'
                }`}
              >
                {f.label}
                {on && (
                  <span
                    className="absolute left-3 right-3 -bottom-px h-0.5"
                    style={{ background: f.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Steps */}
      <section className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <p className={`font-mono text-[11px] uppercase tracking-[0.22em] mb-3 ${flow.accent === 'lime' ? 'text-saffron' : 'text-saffron'}`}>
            /flow · {flow.label.toLowerCase()}
          </p>
          <h2 className="display text-floodlight text-4xl lg:text-6xl max-w-3xl">{flow.tagline}</h2>

          <ol className="mt-14 space-y-px bg-line border border-line rounded-2xl overflow-hidden">
            {flow.steps.map((s) => (
              <li key={s.n} className="bg-base grid md:grid-cols-12 gap-6 p-7 lg:p-9 group hover:bg-surface/30 transition-colors">
                <div className="md:col-span-2">
                  <div
                    className="font-display text-6xl lg:text-7xl leading-none tnum"
                    style={{ color: flow.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                  >
                    {s.n}
                  </div>
                </div>
                <div className="md:col-span-10">
                  <h3 className="font-display text-floodlight text-2xl lg:text-3xl leading-tight">{s.title}</h3>
                  <p className="mt-3 text-floodlight/75 text-base leading-relaxed max-w-3xl">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-5">/ ready</div>
          <h2 className="display text-floodlight text-5xl lg:text-6xl leading-[0.9]">
            Step on
            <br />
            <span className="text-saffron">the pitch.</span>
          </h2>
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="btn-lime !py-4 !px-7">
              Pick your role
            </Link>
            <Link href="/features" className="btn-ghost !py-4 !px-7">
              See features
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;
