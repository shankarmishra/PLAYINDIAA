import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const NAV_LINKS = [
  { href: '/profile', label: 'Dashboard' },
  { href: '/player/fitness', label: 'Fitness' },
  { href: '/player/tournaments', label: 'Tournaments', active: true },
  { href: '/player/bookings', label: 'Bookings' },
  { href: '/profile', label: 'Profile' },
  { href: '/logout', label: 'Logout' },
];

const UPCOMING = [
  { title: 'Summer Cricket League', tagline: 'Local cricket tournament for youth players', date: 'Jun 15, 2024', city: 'Delhi', fee: '₹500', status: 'Open' },
  { title: 'Winter Football Cup', tagline: 'Regional football championship for adults', date: 'Dec 1, 2024', city: 'Mumbai', fee: '₹800', status: 'Open' },
  { title: 'Spring Tennis Open', tagline: 'Annual tennis tournament for all skill levels', date: 'May 20, 2024', city: 'Bangalore', fee: '₹1,200', status: 'Open' },
  { title: 'Badminton Championship', tagline: 'National badminton tournament for all age groups', date: 'Jul 10, 2024', city: 'Chennai', fee: '₹600', status: 'Open' },
  { title: 'Basketball League', tagline: 'Inter-college basketball tournament', date: 'Jun 5, 2024', city: 'Kolkata', fee: '₹400', status: 'Ends soon' },
  { title: 'Volleyball Tournament', tagline: 'Beach volleyball championship', date: 'Aug 15, 2024', city: 'Goa', fee: '₹700', status: 'Open' },
];

const MINE = [
  { title: 'Summer Cricket League', tagline: 'Local cricket tournament for youth players', date: 'Jun 15, 2024', city: 'Delhi', status: 'Confirmed' },
  { title: 'Tennis Championship', tagline: 'Annual tennis tournament for all skill levels', date: 'May 20, 2024', city: 'Bangalore', status: 'Pending' },
  { title: 'Badminton Open', tagline: 'National badminton tournament', date: 'Jul 10, 2024', city: 'Chennai', status: 'Upcoming' },
];

const statusClass = (s: string) => {
  if (s === 'Confirmed' || s === 'Open' || s === 'Champion') return 'border-lime/40 text-lime bg-lime/10';
  if (s === 'Pending' || s === 'Ends soon') return 'border-saffron/40 text-saffron bg-saffron/10';
  if (s === 'Upcoming') return 'border-lime/30 text-lime bg-lime/5';
  return 'border-line text-floodlight bg-surface-2/40';
};

const PlayerTournamentsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchTerm, setSearchTerm] = useState('');

  const TABS = [
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'my-tournaments', label: 'My tournaments' },
    { id: 'completed', label: 'Completed' },
  ];

  return (
    <Layout title="Player Tournaments - TeamUp India" description="Find and join sports tournaments as a player">
      <Head>
        <title>Player Tournaments - TeamUp India</title>
        <meta name="description" content="Find and join sports tournaments as a player" />
      </Head>

      <div className="min-h-screen bg-base text-floodlight">
        {/* Top bar */}
        <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
          <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-3.5 flex items-center gap-6">
            <Link href="/profile" className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime">/ player</span>
              <span className="font-display text-floodlight text-lg leading-none">PlayIndia</span>
            </Link>
            <nav className="flex items-center gap-1 ml-4 flex-1 overflow-x-auto -mx-1 px-1">
              {NAV_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={`flex-shrink-0 px-3 py-2 text-xs font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                  l.active ? 'text-base bg-lime' : 'text-floodlight/70 hover:text-floodlight hover:bg-surface-2/60'
                }`}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ player · tournaments</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Get on the bracket.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Find tournaments near you, lock in registrations, and track every result.
            </p>
          </div>

          {/* Search & filters */}
          <div className="card p-5 mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <svg viewBox="0 0 24 24" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" />
                </svg>
                <input
                  type="text"
                  placeholder="Search tournaments…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-base border border-line text-floodlight placeholder:text-muted text-sm focus:outline-none focus:border-lime transition-colors"
                />
              </div>
              <select className="px-3 py-2 rounded-lg bg-base border border-line text-floodlight text-xs font-mono uppercase tracking-[0.18em] focus:outline-none focus:border-lime transition-colors">
                <option>All sports</option>
                <option>Cricket</option>
                <option>Football</option>
                <option>Tennis</option>
                <option>Badminton</option>
                <option>Basketball</option>
                <option>Volleyball</option>
              </select>
              <select className="px-3 py-2 rounded-lg bg-base border border-line text-floodlight text-xs font-mono uppercase tracking-[0.18em] focus:outline-none focus:border-lime transition-colors">
                <option>All locations</option>
                <option>New Delhi</option>
                <option>Mumbai</option>
                <option>Bangalore</option>
                <option>Chennai</option>
                <option>Kolkata</option>
              </select>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-6 flex gap-2 overflow-x-auto -mx-1 px-1 border-b border-line pb-3">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex-shrink-0 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] transition-colors border ${
                  activeTab === t.id
                    ? 'bg-lime text-base border-lime'
                    : 'bg-base text-floodlight/80 border-line hover:border-lime/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === 'upcoming' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {UPCOMING.map((t) => (
                <div key={t.title} className="card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ open · {t.city}</div>
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusClass(t.status)}`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {t.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-floodlight text-xl">{t.title}</h3>
                  <p className="mt-2 text-sm text-floodlight/70">{t.tagline}</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-mono text-muted">
                    <span>{t.date}</span>
                    <span>{t.city}</span>
                  </div>
                  <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Entry</div>
                      <div className="font-display tnum text-lime text-xl">{t.fee}</div>
                    </div>
                    <button className="btn-lime !py-2 !px-4 text-[10px]">Register</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'my-tournaments' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {MINE.map((t) => (
                <div key={t.title} className="card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ {t.city}</div>
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusClass(t.status)}`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {t.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-floodlight text-xl">{t.title}</h3>
                  <p className="mt-2 text-sm text-floodlight/70">{t.tagline}</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-mono text-muted">
                    <span>{t.date}</span>
                    <span>{t.city}</span>
                  </div>
                  <button className="mt-5 w-full btn-ghost !py-2 text-[10px] justify-center">View details</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'completed' && (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {['Tournament', 'Sport', 'Date', 'Location', 'Result', 'Prize'].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Winter Football Cup', sub: 'Regional championship', sport: 'Football', date: 'Dec 15, 2023', city: 'Mumbai', result: 'Semi-finalist', prize: '₹5,000' },
                      { name: 'Cricket Championship', sub: 'Local league', sport: 'Cricket', date: 'Oct 10, 2023', city: 'Delhi', result: 'Champion', prize: '₹15,000' },
                      { name: 'Tennis Open', sub: 'State championship', sport: 'Tennis', date: 'Aug 5, 2023', city: 'Bangalore', result: 'Quarter-finalist', prize: '₹2,000' },
                    ].map((row) => (
                      <tr key={row.name} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="text-sm text-floodlight">{row.name}</div>
                          <div className="text-xs font-mono text-muted mt-0.5">{row.sub}</div>
                        </td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{row.sport}</td>
                        <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">{row.date}</td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{row.city}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusClass(row.result)}`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {row.result}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-sm font-display tnum text-lime">{row.prize}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PlayerTournamentsPage;
