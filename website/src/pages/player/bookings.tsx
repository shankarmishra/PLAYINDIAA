import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const NAV_LINKS = [
  { href: '/profile', label: 'Dashboard' },
  { href: '/player/fitness', label: 'Fitness' },
  { href: '/player/tournaments', label: 'Tournaments' },
  { href: '/player/bookings', label: 'Bookings', active: true },
  { href: '/profile', label: 'Profile' },
  { href: '/logout', label: 'Logout' },
];

const COACHES = [
  { name: 'Rahul Sharma', sport: 'Cricket Coach', rating: 4.2, exp: '8 years', rate: '₹1,200/session', tagline: 'Specializes in batting and fielding techniques for all skill levels' },
  { name: 'Priya Patel', sport: 'Tennis Coach', rating: 4.8, exp: '6 years', rate: '₹1,500/session', tagline: 'Specializes in serving and groundstroke techniques for competitive players' },
  { name: 'Amit Kumar', sport: 'Badminton Coach', rating: 4.0, exp: '5 years', rate: '₹1,000/session', tagline: 'Specializes in footwork and smash techniques for intermediate players' },
  { name: 'Sneha Gupta', sport: 'Football Coach', rating: 4.5, exp: '7 years', rate: '₹1,300/session', tagline: 'Specializes in dribbling and shooting techniques for youth players' },
  { name: 'Vikram Singh', sport: 'Basketball Coach', rating: 4.3, exp: '9 years', rate: '₹1,400/session', tagline: 'Specializes in shooting and defense techniques for competitive players' },
  { name: 'Kavya Reddy', sport: 'Volleyball Coach', rating: 4.6, exp: '4 years', rate: '₹1,100/session', tagline: 'Specializes in serving and spiking techniques for intermediate players' },
];

const MY_BOOKINGS = [
  { coach: 'Rahul Sharma', sport: 'Cricket', when: 'Jun 15, 2024 · 04:00 PM', status: 'Confirmed', amount: '₹1,200', actions: ['Cancel', 'Reschedule'] },
  { coach: 'Priya Patel', sport: 'Tennis', when: 'Jun 14, 2024 · 06:00 PM', status: 'Pending', amount: '₹1,500', actions: ['Cancel', 'Confirm'] },
  { coach: 'Amit Kumar', sport: 'Badminton', when: 'Jun 12, 2024 · 05:00 PM', status: 'Completed', amount: '₹1,000', actions: ['Review', 'Repeat'] },
  { coach: 'Sneha Gupta', sport: 'Football', when: 'Jun 10, 2024 · 03:00 PM', status: 'Cancelled', amount: '₹1,300', actions: ['Book again'] },
];

const statusClass = (s: string) => {
  if (s === 'Confirmed' || s === 'Completed') return 'border-lime/40 text-lime bg-lime/10';
  if (s === 'Pending') return 'border-saffron/40 text-saffron bg-saffron/10';
  if (s === 'Cancelled') return 'border-saffron/40 text-saffron bg-saffron/10';
  return 'border-line text-floodlight bg-surface-2/40';
};

const Stars: React.FC<{ rating: number }> = ({ rating }) => {
  const full = Math.round(rating);
  return (
    <span className="font-mono text-sm">
      <span className="text-lime">{'★'.repeat(full)}</span>
      <span className="text-muted">{'★'.repeat(5 - full)}</span>
      <span className="ml-2 text-xs text-muted">({rating.toFixed(1)})</span>
    </span>
  );
};

const PlayerBookingsPage = () => {
  const [activeTab, setActiveTab] = useState('find-coach');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSport, setSelectedSport] = useState('');

  const TABS = [
    { id: 'find-coach', label: 'Find coaches' },
    { id: 'my-bookings', label: 'My bookings' },
    { id: 'availability', label: 'My schedule' },
  ];

  return (
    <Layout title="Player Bookings - TeamUp India" description="Find and book coaches as a player">
      <Head>
        <title>Player Bookings - TeamUp India</title>
        <meta name="description" content="Find and book coaches as a player" />
      </Head>

      <div className="min-h-screen bg-base text-floodlight">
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
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ player · bookings</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Book a coach.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Verified coaches for every sport, with live availability and instant booking.
            </p>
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

          {activeTab === 'find-coach' && (
            <div className="space-y-6">
              {/* Search */}
              <div className="card p-5">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <svg viewBox="0 0 24 24" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.3-4.3" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search coaches by name, location, or expertise…"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-base border border-line text-floodlight placeholder:text-muted text-sm focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <select
                    value={selectedSport}
                    onChange={(e) => setSelectedSport(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-base border border-line text-floodlight text-xs font-mono uppercase tracking-[0.18em] focus:outline-none focus:border-lime transition-colors"
                  >
                    <option value="">All sports</option>
                    <option value="cricket">Cricket</option>
                    <option value="football">Football</option>
                    <option value="tennis">Tennis</option>
                    <option value="badminton">Badminton</option>
                    <option value="basketball">Basketball</option>
                    <option value="volleyball">Volleyball</option>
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

              {/* Coach cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {COACHES.map((c) => (
                  <div key={c.name} className="card p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-surface-2 border border-line flex items-center justify-center font-display text-floodlight text-xl flex-shrink-0">
                        {c.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-floodlight text-lg leading-tight">{c.name}</h3>
                        <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted mt-1">{c.sport}</p>
                        <div className="mt-1.5"><Stars rating={c.rating} /></div>
                      </div>
                    </div>
                    <div className="mt-5 flex items-center justify-between text-xs font-mono text-muted">
                      <span>Exp · {c.exp}</span>
                      <span className="text-lime">{c.rate}</span>
                    </div>
                    <p className="mt-4 text-sm text-floodlight/70 line-clamp-2 min-h-[2.5rem]">{c.tagline}</p>
                    <div className="mt-5 flex gap-2">
                      <button className="flex-1 btn-lime !py-2 text-[10px] justify-center">Book now</button>
                      <button className="btn-ghost !py-2 !px-4 text-[10px]">Profile</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'my-bookings' && (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {['Coach', 'Sport', 'Date & Time', 'Status', 'Amount', 'Actions'].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MY_BOOKINGS.map((row) => (
                      <tr key={row.coach + row.when} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-surface-2 border border-line flex items-center justify-center font-display text-floodlight text-sm">
                              {row.coach.charAt(0)}
                            </div>
                            <span className="text-sm text-floodlight">{row.coach}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{row.sport}</td>
                        <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">{row.when}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusClass(row.status)}`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {row.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-sm font-display tnum text-floodlight">{row.amount}</td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          {row.actions.map((a, i) => (
                            <button key={a} className={`link-athletic ${i === 0 ? 'text-lime' : 'text-floodlight/70'} ${i > 0 ? 'ml-4' : ''}`}>
                              {a} →
                            </button>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'availability' && (
            <div className="space-y-5">
              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ schedule</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl mb-2">Set your availability</h3>
                <p className="text-sm text-floodlight/70 mb-6">Let coaches know when you’re free for sessions.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">Select days</div>
                    <div className="space-y-2">
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                        <label key={day} className="flex items-center gap-2 cursor-pointer text-sm text-floodlight/85 hover:text-floodlight">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-line bg-base text-lime focus:ring-lime focus:ring-offset-base"
                          />
                          {day}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">Preferred time slots</div>
                    <div className="space-y-2">
                      {[
                        { id: 'morning', label: 'Morning (6AM – 12PM)' },
                        { id: 'afternoon', label: 'Afternoon (12PM – 6PM)' },
                        { id: 'evening', label: 'Evening (6PM – 10PM)' },
                      ].map((s) => (
                        <label key={s.id} className="flex items-center gap-2 cursor-pointer text-sm text-floodlight/85 hover:text-floodlight">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-line bg-base text-lime focus:ring-lime focus:ring-offset-base"
                          />
                          {s.label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button className="btn-lime">Save availability</button>
                </div>
              </div>

              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ current</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Your current availability</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Monday · Morning, Afternoon',
                    'Tuesday · Evening',
                    'Wednesday · Morning, Afternoon',
                    'Thursday · Afternoon, Evening',
                    'Saturday · Morning',
                  ].map((chip) => (
                    <span key={chip} className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1.5 rounded-full border border-lime/40 text-lime bg-lime/10">
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PlayerBookingsPage;
