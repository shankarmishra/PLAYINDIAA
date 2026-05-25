import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const RECENT_MATCHES = [
  { sport: 'Cricket',   venue: 'Marine Lines Maidan', date: '24 May · 7 PM', squad: 'With Aman, Rohan + 5', result: 'Won' },
  { sport: 'Football',  venue: 'Cooperage Ground',     date: '21 May · 8 PM', squad: 'With Imran + 9',        result: 'Lost' },
  { sport: 'Badminton', venue: 'MIG Club Bandra',      date: '19 May · 7 PM', squad: 'vs Priya',              result: 'Won 2-1' },
  { sport: 'Cricket',   venue: 'Shivaji Park',         date: '17 May · 7 AM', squad: 'Squad of 10',           result: 'Draw' },
  { sport: 'Cricket',   venue: 'Andheri Sports Cmpx',  date: '15 May · 6 PM', squad: 'With Aman + 4',         result: 'Won' },
];

const BADGES = [
  { name: 'First match',        icon: '🥇', unlocked: true,  desc: 'Played your first PlayIndia match' },
  { name: 'Verified',           icon: '✓',  unlocked: true,  desc: 'KYC complete · Aadhaar + face match' },
  { name: 'Squad starter',      icon: '⚡', unlocked: true,  desc: 'Hosted 10 squad calls' },
  { name: '50 matches',         icon: '🏆', unlocked: true,  desc: 'Played 50 matches on the network' },
  { name: 'Triple sport',       icon: '🎯', unlocked: true,  desc: 'Active in 3+ sports' },
  { name: 'Local legend',       icon: '🌟', unlocked: true,  desc: 'Top 10 player in your area' },
  { name: '100 matches',        icon: '💯', unlocked: false, desc: 'Play 100 matches' },
  { name: 'Tournament winner',  icon: '👑', unlocked: false, desc: 'Win a PlayIndia tournament' },
  { name: 'Crowd favourite',    icon: '❤️', unlocked: false, desc: 'Receive 50 five-star reviews' },
];

const PlayerProfile: React.FC = () => {
  const [user, setUser] = useState<any>({
    name: 'Aarav Mehta', handle: '@aarav.bats', city: 'Bandra W, Mumbai',
    level: 'Pro', trustScore: 92, kycVerified: true, walletBalance: 2840,
    matches: 124, hours: 218, friends: 47, cities: 4,
    sports: ['Cricket', 'Football', 'Badminton'],
  });

  useEffect(() => {
    try {
      const stored = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
      if (stored) {
        const u = JSON.parse(stored);
        setUser((prev: any) => ({ ...prev, name: u.name || prev.name, city: u.profile?.city || prev.city }));
      }
    } catch { /* keep defaults */ }
  }, []);

  return (
    <div className="bg-base text-floodlight min-h-screen">
      <Head>
        <title>Your profile — PlayIndia</title>
        <meta name="description" content="Your PlayIndia player profile, stats, and badges" />
      </Head>

      <section className="relative bg-surface border-b border-line">
        <div className="floodlight absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-10 lg:py-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ your profile</div>
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex items-start gap-5">
              <div className="relative flex-shrink-0">
                <img
                  src="https://api.dicebear.com/9.x/personas/svg?seed=Aarav&backgroundColor=ffffff&hair=shortCombover,sideShave&hairColor=000000,362a22"
                  alt={user.name}
                  className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl border-2 border-line bg-white"
                />
                {user.kycVerified && (
                  <span className="absolute -bottom-2 -right-2 inline-flex items-center gap-1 bg-pitch text-white text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full border-2 border-base">
                    <svg viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
                    KYC
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="display text-floodlight text-3xl lg:text-5xl leading-none truncate">{user.name}</h1>
                <div className="mt-2 font-mono text-xs text-muted uppercase tracking-wider">{user.handle} · {user.city}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="chip"><span className="chip-dot" style={{ background: 'var(--color-saffron)', boxShadow: '0 0 10px var(--color-saffron)' }} />Level · {user.level}</span>
                  <span className="chip">Trust score · <span className="text-saffron font-mono">{user.trustScore}</span></span>
                  {user.sports.map((s: string) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end gap-3">
              <Link href="/player/settings" className="btn-ghost !py-2.5 !px-4 text-xs">Edit profile</Link>
              <Link href="/find-players" className="btn-lime !py-2.5 !px-5 text-xs">
                Find a match
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-10 grid lg:grid-cols-12 gap-8">
        {/* Stats scoreboard */}
        <div className="lg:col-span-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-3">/ all-time</div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {[
              { label: 'Matches played', val: user.matches, sub: 'across 3 sports' },
              { label: 'Hours on pitch', val: user.hours,   sub: 'since you joined' },
              { label: 'Friends in squad', val: user.friends, sub: 'verified players' },
              { label: 'Cities played', val: user.cities,    sub: 'Mumbai · Pune · Goa · DXB' },
            ].map((s) => (
              <div key={s.label} className="bg-surface p-5 lg:p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{s.sub}</div>
                <div className="mt-3 font-display tnum text-floodlight text-4xl lg:text-5xl leading-none">{s.val}</div>
                <div className="mt-2 text-sm text-floodlight/70">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Recent matches */}
          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron">/ recent matches</div>
                <h2 className="mt-1 font-display text-floodlight text-2xl">Last 5 played</h2>
              </div>
              <Link href="#" className="link-athletic text-floodlight">View all →</Link>
            </div>
            <div className="card overflow-hidden">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-line bg-base">
                    {['Sport', 'Venue', 'When', 'Squad', 'Result'].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RECENT_MATCHES.map((m, i) => (
                    <tr key={i} className="border-b border-line last:border-0 hover:bg-base transition-colors">
                      <td className="px-5 py-3.5 text-sm text-floodlight">{m.sport}</td>
                      <td className="px-5 py-3.5 text-sm text-floodlight">{m.venue}</td>
                      <td className="px-5 py-3.5 text-xs font-mono text-muted">{m.date}</td>
                      <td className="px-5 py-3.5 text-xs text-muted">{m.squad}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-block text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                          m.result === 'Lost' ? 'border-saffron/40 text-saffron bg-saffron/10' : 'border-pitch/40 text-pitch bg-pitch/10'
                        }`}>{m.result}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Badges */}
          <div className="mt-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-1">/ badges</div>
            <h2 className="font-display text-floodlight text-2xl mb-5">{BADGES.filter(b=>b.unlocked).length} / {BADGES.length} unlocked</h2>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-3">
              {BADGES.map((b) => (
                <div key={b.name} className={`card p-4 text-center ${b.unlocked ? '' : 'opacity-40 grayscale'}`} title={b.desc}>
                  <div className="text-3xl mb-2">{b.icon}</div>
                  <div className="font-display text-floodlight text-xs uppercase tracking-wide">{b.name}</div>
                  <div className="mt-1 text-[10px] text-muted leading-snug">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side cards */}
        <div className="lg:col-span-4 space-y-5">
          <div className="card p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ wallet</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-display tnum text-floodlight text-4xl">₹</span>
              <span className="font-display tnum text-floodlight text-4xl">{user.walletBalance.toLocaleString('en-IN')}</span>
            </div>
            <Link href="/player/wallet" className="mt-3 inline-flex link-athletic text-saffron">Manage wallet →</Link>
          </div>
          <div className="card p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ favourite sports</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {user.sports.map((s: string) => (
                <span key={s} className="chip">{s}</span>
              ))}
              <Link href="/player/settings" className="chip border-dashed text-muted">+ Add</Link>
            </div>
          </div>
          <div className="card p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ connected</div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-floodlight">Health Connect</span>
                <span className="text-pitch font-mono text-xs">linked</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-floodlight">Google Calendar</span>
                <span className="text-muted font-mono text-xs">not linked</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-floodlight">UPI · GPay</span>
                <span className="text-pitch font-mono text-xs">linked</span>
              </div>
            </div>
          </div>
          <div className="card p-5 bg-floodlight text-base">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron mb-2">/ invite</div>
            <h3 className="font-display text-2xl">Earn ₹50</h3>
            <p className="mt-2 text-sm text-base/70">For every friend who joins via your link and plays their first match.</p>
            <button className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron text-base text-xs font-display uppercase tracking-wider hover:translate-y-[-1px] transition-transform">
              Copy invite link
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlayerProfile;
