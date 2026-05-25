import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const NAV_LINKS = [
  { href: '/profile', label: 'Dashboard' },
  { href: '/player/fitness', label: 'Fitness', active: true },
  { href: '/player/tournaments', label: 'Tournaments' },
  { href: '/player/bookings', label: 'Bookings' },
  { href: '/profile', label: 'Profile' },
  { href: '/logout', label: 'Logout' },
];

const intensityClass = (s: string) => {
  if (s === 'High') return 'border-saffron/40 text-saffron bg-saffron/10';
  if (s === 'Medium') return 'border-saffron/40 text-saffron bg-saffron/10';
  return 'border-line text-floodlight bg-surface-2/40';
};

const PlayerFitnessPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('this-month');

  const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'progress', label: 'Progress' },
    { id: 'goals', label: 'Goals' },
  ];

  return (
    <Layout title="Player Fitness Tracker - TeamUp India" description="Track your fitness and performance as a player">
      <Head>
        <title>Player Fitness Tracker - TeamUp India</title>
        <meta name="description" content="Track your fitness and performance as a player" />
      </Head>

      <div className="min-h-screen bg-base text-floodlight">
        <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
          <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-3.5 flex items-center gap-6">
            <Link href="/profile" className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ player</span>
              <span className="font-display text-floodlight text-lg leading-none">PlayIndia</span>
            </Link>
            <nav className="flex items-center gap-1 ml-4 flex-1 overflow-x-auto -mx-1 px-1">
              {NAV_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={`flex-shrink-0 px-3 py-2 text-xs font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                  l.active ? 'text-base bg-saffron' : 'text-floodlight/70 hover:text-floodlight hover:bg-surface-2/60'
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
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ player · fitness</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Train smart.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Track your fitness, log every session, and crush every goal.
            </p>
          </div>

          {/* Scoreboard */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
            {[
              { idx: 'S01', label: 'Current fitness', sub: '↑ 0.5 MoM', value: '8.2', suffix: '/10', tone: 'lime' },
              { idx: 'S02', label: 'Training hours', sub: 'This month', value: '32', suffix: 'h', tone: 'floodlight' },
              { idx: 'S03', label: 'Avg performance', sub: 'All sports', value: '7.8', suffix: '/10', tone: 'floodlight' },
              { idx: 'S04', label: 'Active goals', sub: 'Of 5', value: '3', suffix: '', tone: 'lime' },
            ].map((s) => (
              <div key={s.idx} className="relative bg-base p-6 lg:p-7 group hover:bg-surface/30 transition-colors">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {s.idx} · {s.sub}
                </div>
                <div className={`mt-4 font-display tnum leading-none ${s.tone === 'lime' ? 'text-saffron' : 'text-floodlight'}`}>
                  <span className="text-4xl lg:text-5xl">{s.value}</span>
                  <span className="text-muted text-xl ml-1">{s.suffix}</span>
                </div>
                <div className="mt-3 text-floodlight/75 text-sm">{s.label}</div>
                <div className="mt-5 h-px bg-line group-hover:bg-saffron transition-colors" />
              </div>
            ))}
          </div>

          {/* Tabs + date range */}
          <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex gap-2 overflow-x-auto -mx-1 px-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] transition-colors border ${
                    activeTab === t.id
                      ? 'bg-saffron text-base border-saffron'
                      : 'bg-base text-floodlight/80 border-line hover:border-saffron/60'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 rounded-lg bg-base border border-line text-floodlight text-xs font-mono uppercase tracking-[0.18em] focus:outline-none focus:border-saffron transition-colors"
            >
              <option value="today">Today</option>
              <option value="this-week">This week</option>
              <option value="this-month">This month</option>
              <option value="last-3-months">Last 3 months</option>
              <option value="this-year">This year</option>
            </select>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ trend</div>
                <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Fitness overview</h2>
                <div className="h-64 rounded-xl pitch-grid border border-line flex items-center justify-center">
                  <p className="text-sm text-floodlight/60">Fitness chart visualization</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ recent</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Recent activities</h2>
                  <div className="space-y-1">
                    {[
                      { name: 'Cricket Training', when: '2 hours ago', delta: '+0.2' },
                      { name: 'Tennis Practice', when: 'Yesterday', delta: '+0.1' },
                      { name: 'Badminton Session', when: '2 days ago', delta: '+0.3' },
                      { name: 'Fitness Workout', when: '3 days ago', delta: '+0.1' },
                    ].map((row) => (
                      <div key={row.name} className="flex items-center justify-between py-3 border-b border-line last:border-0">
                        <div>
                          <div className="text-sm text-floodlight">{row.name}</div>
                          <div className="text-xs font-mono text-muted mt-0.5">{row.when}</div>
                        </div>
                        <div className="font-display tnum text-saffron text-lg">{row.delta}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ sport</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Sport performance</h2>
                  <div className="space-y-4">
                    {[
                      { label: 'Cricket', value: '8.5', pct: 85 },
                      { label: 'Tennis', value: '7.2', pct: 72 },
                      { label: 'Badminton', value: '7.8', pct: 78 },
                      { label: 'Football', value: '6.9', pct: 69 },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex items-baseline justify-between mb-1.5">
                          <span className="text-sm text-floodlight">{row.label}</span>
                          <span className="font-display tnum text-floodlight">{row.value}<span className="text-muted text-xs">/10</span></span>
                        </div>
                        <div className="h-1.5 bg-line rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${row.pct}%`, background: 'var(--color-lime)' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ fitness</div>
                  <h3 className="mt-1 font-display text-floodlight text-xl mb-5">Fitness progress</h3>
                  <div className="h-64 rounded-xl pitch-grid border border-line flex items-center justify-center">
                    <p className="text-sm text-floodlight/60">Fitness progress chart</p>
                  </div>
                </div>
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ trends</div>
                  <h3 className="mt-1 font-display text-floodlight text-xl mb-5">Performance trends</h3>
                  <div className="h-64 rounded-xl pitch-grid border border-line flex items-center justify-center">
                    <p className="text-sm text-floodlight/60">Performance trend chart</p>
                  </div>
                </div>
              </div>

              <div className="card overflow-hidden">
                <div className="p-6 lg:p-8 pb-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ log</div>
                  <h3 className="mt-1 font-display text-floodlight text-2xl">Training log</h3>
                </div>
                <div className="overflow-x-auto border-t border-line">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-line">
                        {['Date', 'Sport', 'Duration', 'Intensity', 'Improvement'].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { date: 'May 15, 2024', sport: 'Cricket', dur: '2 hours', intensity: 'High', delta: '+0.2' },
                        { date: 'May 14, 2024', sport: 'Tennis', dur: '1.5 hours', intensity: 'Medium', delta: '+0.1' },
                        { date: 'May 12, 2024', sport: 'Badminton', dur: '1.5 hours', intensity: 'High', delta: '+0.3' },
                        { date: 'May 10, 2024', sport: 'Fitness', dur: '1 hour', intensity: 'Medium', delta: '+0.1' },
                      ].map((row) => (
                        <tr key={row.date} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                          <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">{row.date}</td>
                          <td className="px-5 py-3.5 text-sm text-floodlight">{row.sport}</td>
                          <td className="px-5 py-3.5 text-xs font-mono text-floodlight">{row.dur}</td>
                          <td className="px-5 py-3.5">
                            <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${intensityClass(row.intensity)}`}>
                              <span className="w-1 h-1 rounded-full bg-current" />
                              {row.intensity}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 font-display tnum text-saffron">{row.delta}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-5">
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ goals</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Fitness goals</h2>
                </div>
                <button className="btn-lime">Add goal</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { title: 'Improve Cricket Batting', body: 'Increase batting average to 45', pct: 65, due: 'Aug 2024', status: 'In progress' },
                  { title: 'Tennis Serve Accuracy', body: 'Achieve 85% first serve accuracy', pct: 45, due: 'Jul 2024', status: 'In progress' },
                  { title: 'Badminton Footwork', body: 'Improve court coverage by 20%', pct: 80, due: 'Jun 2024', status: 'Completed' },
                ].map((g) => (
                  <div key={g.title} className="card p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ goal</div>
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                        g.status === 'Completed' ? 'border-saffron/40 text-saffron bg-saffron/10' : 'border-saffron/40 text-saffron bg-saffron/10'
                      }`}>
                        <span className="w-1 h-1 rounded-full bg-current" />
                        {g.status}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-floodlight text-lg">{g.title}</h3>
                    <p className="mt-2 text-sm text-floodlight/70">{g.body}</p>
                    <div className="mt-5">
                      <div className="h-1.5 bg-line rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${g.pct}%`, background: 'var(--color-lime)' }}
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-xs font-mono text-muted">
                        <span>{g.pct}% complete</span>
                        <span>Due {g.due}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ trophy case</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Achievements</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: 'Cricket Pro', sub: 'Level 5' },
                    { label: 'Tennis Ace', sub: 'Level 4' },
                    { label: 'Badminton Pro', sub: 'Level 6' },
                    { label: 'Fitness', sub: 'Level 7' },
                  ].map((a) => (
                    <div key={a.label} className="rounded-xl border border-line bg-base p-5 text-center hover:border-saffron/40 transition-colors">
                      <div className="w-10 h-10 mx-auto rounded-full bg-saffron/10 border border-saffron/30 flex items-center justify-center font-display text-saffron">
                        ★
                      </div>
                      <div className="mt-3 font-display text-floodlight text-sm">{a.label}</div>
                      <div className="mt-1 text-xs font-mono uppercase tracking-[0.18em] text-muted">{a.sub}</div>
                    </div>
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

export default PlayerFitnessPage;
