import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /features — feature inventory by role. Tabular, scoreboard-like grid.
   ========================================================================= */

type Feature = { code: string; title: string; body: string };

const PLAYER: Feature[] = [
  { code: 'PL-01', title: 'Find players', body: 'Match-make by skill, sport and distance. Form squads in under a minute.' },
  { code: 'PL-02', title: 'Find coaches', body: 'Verified profiles, real availability calendars, transparent rates.' },
  { code: 'PL-03', title: 'Book pitches', body: 'PlayPoints network — turfs, courts, halls. Pay by wallet, hold by hour.' },
  { code: 'PL-04', title: 'Tournaments', body: 'Enter as individual or team. Brackets and live scores in the app.' },
  { code: 'PL-05', title: 'Equipment', body: 'Local sellers, same-day delivery, returns that actually work.' },
  { code: 'PL-06', title: 'Health Connect', body: 'Steps, distance, lap times — your story in numbers, week by week.' },
];

const COACH: Feature[] = [
  { code: 'CO-01', title: 'Verified profile', body: 'KYC + face match once. Trust badge for life.' },
  { code: 'CO-02', title: 'Academy mode', body: 'Batches, attendance, parent dashboard, monthly reports.' },
  { code: 'CO-03', title: 'Auto-scheduling', body: 'Players pick free slots from your calendar. No DM ping-pong.' },
  { code: 'CO-04', title: 'Direct payouts', body: 'Weekly settlement to your bank. No follow-up calls.' },
  { code: 'CO-05', title: 'Performance ledger', body: 'Track each student’s arc — reps, attendance, attendance%, growth.' },
  { code: 'CO-06', title: 'Video analysis', body: 'Annotate clips, share with parents, build a coaching record.' },
];

const STORE: Feature[] = [
  { code: 'ST-01', title: 'Multi-vendor catalog', body: 'List items in minutes. Inventory syncs across the network.' },
  { code: 'ST-02', title: 'Sponsored placements', body: 'Boost a product on home, search, or tournament pages — set the budget.' },
  { code: 'ST-03', title: 'Flash sales', body: 'Schedule, target by city or tournament, track in real time.' },
  { code: 'ST-04', title: 'Same-day delivery', body: 'Route to your delivery partners, or use the PlayIndia network.' },
  { code: 'ST-05', title: 'Loyalty tiers', body: 'Reward repeat buyers. Auto-tier with no admin work.' },
  { code: 'ST-06', title: 'Daily ledger', body: 'Revenue, returns, payouts — exportable, audit-ready.' },
];

const DELIVERY: Feature[] = [
  { code: 'DL-01', title: 'Self-scheduling', body: 'You set your shifts. Algorithm respects them.' },
  { code: 'DL-02', title: 'Live route', body: 'Pickup → drop optimised. Heatmaps for the next active zone.' },
  { code: 'DL-03', title: 'Weekly payouts', body: 'Settle every Monday. Tips & bonuses on the same statement.' },
  { code: 'DL-04', title: 'Insurance covered', body: 'On-duty cover by default. No paperwork drama.' },
];

const FeaturesPage: React.FC = () => (
  <div className="bg-base text-floodlight">
    <Head>
      <title>Features — PlayIndia</title>
      <meta name="description" content="Every feature on the PlayIndia network, by role." />
    </Head>

    {/* Hero */}
    <section className="relative overflow-hidden">
      {/* Real cricket action photograph */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=2400&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-base/60 via-base/90 to-base" />
      </div>
      <div className="floodlight absolute inset-0" aria-hidden="true" />
      <div className="pitch-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-14">
        <div className="chip mb-7">
          <span className="chip-dot" />
          The kit · v2.4
        </div>
        <h1 className="display-tight text-floodlight text-5xl sm:text-6xl lg:text-7xl leading-[0.9]">
          Every feature,
          <br />
          by <span className="text-saffron">role</span>.
        </h1>
        <p className="mt-6 text-floodlight/75 text-lg max-w-2xl">
          A working inventory of what the platform actually does today. Anything marked <span className="text-saffron">live</span> is shipped; anything else is in the next sprint.
        </p>
      </div>
    </section>

    <FeatureSection
      slug="players"
      title="For players"
      accent="lime"
      total={PLAYER.length}
      blurb="Find a coach, book a pitch, join a tournament, buy gear, track your week."
      features={PLAYER}
    />
    <FeatureSection
      slug="coaches"
      title="For coaches"
      accent="lime"
      total={COACH.length}
      blurb="Run your sessions and academy without the spreadsheet drag."
      features={COACH}
    />
    <FeatureSection
      slug="stores"
      title="For stores"
      accent="saffron"
      total={STORE.length}
      blurb="Be the kit-room for your city. Sell, ship, settle."
      features={STORE}
    />
    <FeatureSection
      slug="delivery"
      title="For delivery partners"
      accent="saffron"
      total={DELIVERY.length}
      blurb="Pick orders nearby, set your hours, get paid on time."
      features={DELIVERY}
    />

    {/* Closing CTA */}
    <section className="relative bg-base border-t border-line">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 text-center">
        <h2 className="display text-floodlight text-5xl lg:text-6xl leading-[0.9]">
          Pick a role.
          <br />
          <span className="text-saffron">Pick it up.</span>
        </h2>
        <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-3">
          <Link href="/register" className="btn-lime !py-4 !px-7">
            Join the league
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
          <Link href="/how-it-works" className="btn-ghost !py-4 !px-7">
            How it works
          </Link>
        </div>
      </div>
    </section>
  </div>
);

const FeatureSection: React.FC<{
  slug: string;
  title: string;
  accent: 'lime' | 'saffron';
  total: number;
  blurb: string;
  features: Feature[];
}> = ({ slug, title, accent, total, blurb, features }) => (
  <section id={slug} className="relative bg-base border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
      <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
        <div className="lg:col-span-7">
          <div className={`font-mono text-[11px] uppercase tracking-[0.22em] mb-3 ${accent === 'lime' ? 'text-saffron' : 'text-saffron'}`}>
            /{slug} · {total} features
          </div>
          <h2 className="display text-floodlight text-4xl lg:text-6xl">{title}</h2>
        </div>
        <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">{blurb}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
        {features.map((f) => (
          <div key={f.code} className="bg-base p-6 lg:p-7 hover:bg-surface/40 transition-colors group">
            <div className="flex items-center justify-between">
              <span className={`font-mono text-[11px] uppercase tracking-[0.22em] ${accent === 'lime' ? 'text-saffron' : 'text-saffron'}`}>
                {f.code}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted px-2 py-0.5 border border-line rounded-full">live</span>
            </div>
            <h3 className="mt-4 font-display text-floodlight text-xl leading-tight">{f.title}</h3>
            <p className="mt-2 text-floodlight/70 text-[14px] leading-relaxed">{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesPage;
