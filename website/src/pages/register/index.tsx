import Head from 'next/head';
import Link from 'next/link';

const ROLES = [
  {
    id: '01',
    title: 'Player',
    href: '/register/player',
    accent: 'lime' as const,
    blurb: 'Find a coach, book a pitch, join a tournament, build your squad. Free to join.',
    points: ['Skill-matched coaches', 'Pitch booking by the hour', 'Tournament entry', 'PlayPoints wallet'],
    time: '~ 60 seconds',
  },
  {
    id: '02',
    title: 'Coach',
    href: '/register/coach',
    accent: 'lime' as const,
    blurb: 'Run your sessions and academy on autopilot. Auto-scheduling, payouts, parent updates.',
    points: ['Verified coach profile', 'Academy mode', 'Direct payouts', 'Performance ledger'],
    time: '~ 8 minutes',
    badge: 'KYC required',
  },
  {
    id: '03',
    title: 'Store',
    href: '/register/store',
    accent: 'saffron' as const,
    blurb: 'List your inventory, take orders, run flash sales, ship same-day in your city.',
    points: ['Multi-vendor catalog', 'Live inventory', 'Sponsored placements', 'Same-day delivery'],
    time: '~ 10 minutes',
    badge: 'GST required',
  },
  {
    id: '04',
    title: 'Delivery',
    href: '/register/delivery',
    accent: 'saffron' as const,
    blurb: 'Pick orders nearby, set your own hours, earn per drop. Weekly settlement.',
    points: ['Self-scheduling', 'Live route', 'Weekly payouts', 'Insurance covered'],
    time: '~ 5 minutes',
    badge: 'Vehicle KYC',
  },
];

export default function Register() {
  return (
    <div className="relative bg-base text-floodlight overflow-hidden">
      <Head>
        <title>Pick your role — PlayIndia</title>
        <meta name="description" content="Join PlayIndia as a player, coach, store, or delivery partner. India’s sports network." />
      </Head>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Tennis action photograph */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-base/60 via-base/90 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 pb-10 lg:pt-20 lg:pb-12">
          <div className="chip mb-7">
            <span className="chip-dot" />
            New player check-in
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-5xl sm:text-6xl lg:text-7xl leading-[0.9]">
              Pick your
              <br />
              <span className="text-saffron">role</span>. Pick
              <br />
              your team.
            </h1>
            <p className="lg:col-span-4 text-floodlight/75 text-lg leading-relaxed">
              One account. Four ways to use the network. Whatever you pick now, you can join the others later from your profile.
            </p>
          </div>
        </div>
      </section>

      {/* Role cards */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20">
          <div className="grid md:grid-cols-2 gap-5">
            {ROLES.map((role) => (
              <Link
                key={role.id}
                href={role.href}
                className="card relative p-7 lg:p-9 group overflow-hidden"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                      {role.id} / role · {role.time}
                    </div>
                    <h2 className="font-display text-floodlight text-5xl mt-2 leading-none">
                      Join as {role.title}
                    </h2>
                  </div>
                  <span
                    className="font-display text-7xl lg:text-8xl leading-none select-none transition-transform group-hover:translate-x-1"
                    style={{
                      color: role.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)',
                      opacity: 0.16,
                    }}
                  >
                    {role.id}
                  </span>
                </div>

                <p className="mt-5 text-floodlight/80 text-[15px] leading-relaxed max-w-md">
                  {role.blurb}
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-2">
                  {role.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-floodlight">
                      <span
                        className="inline-block w-1.5 h-1.5 rounded-full"
                        style={{ background: role.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                      />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center justify-between">
                  <span className="link-athletic text-floodlight">
                    Start onboarding
                    <svg viewBox="0 0 24 24" className="inline w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                  {role.badge && (
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted px-2 py-1 border border-line rounded-full">
                      {role.badge}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-line">
            <p className="text-floodlight/70 text-sm">
              Already on the network?
            </p>
            <Link href="/login" className="btn-ghost">
              Sign in instead
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why join */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ why we exist</div>
          <h2 className="display text-floodlight text-4xl lg:text-6xl max-w-3xl">
            Built so the
            <br />
            <span className="text-saffron">small</span> guys win.
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { k: 'B1', t: 'Verified, every time', b: 'Players see KYC-checked coaches. Stores get GST-verified vendors. Reviews are linked to real bookings.' },
              { k: 'B2', t: 'Local-first economics', b: 'Lower take rates than the global platforms. The corner store competes with the chain.' },
              { k: 'B3', t: 'One profile, all roles', b: 'Today’s player can be tomorrow’s tournament organiser. Switch hats from the same account.' },
            ].map((b) => (
              <div key={b.k} className="border border-line rounded-2xl p-7 bg-base">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-3">{b.k} / promise</div>
                <h3 className="font-display text-floodlight text-2xl leading-tight">{b.t}</h3>
                <p className="mt-3 text-floodlight/70 text-[15px] leading-relaxed">{b.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
