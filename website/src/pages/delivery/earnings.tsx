import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const DeliveryEarningsPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('this-month');

  const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'payouts', label: 'Payouts' },
    { id: 'performance', label: 'Performance' },
  ];

  const NAV_LINKS = [
    { href: '/delivery', label: 'Dashboard' },
    { href: '/delivery/active', label: 'Active' },
    { href: '/delivery/earnings', label: 'Earnings', active: true },
    { href: '/profile', label: 'Profile' },
    { href: '/logout', label: 'Logout' },
  ];

  return (
    <Layout title="Delivery Earnings Dashboard - TeamUp India" description="Track your delivery earnings and performance">
      <Head>
        <title>Delivery Earnings Dashboard - TeamUp India</title>
        <meta name="description" content="Track your delivery earnings and performance" />
      </Head>

      <div className="min-h-screen bg-base text-floodlight">
        {/* Top bar */}
        <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
          <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-3.5 flex items-center gap-6">
            <Link href="/delivery" className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ delivery</span>
              <span className="font-display text-floodlight text-lg leading-none">PlayIndia</span>
            </Link>
            <nav className="flex items-center gap-1 ml-4 flex-1 overflow-x-auto -mx-1 px-1">
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className={`flex-shrink-0 px-3 py-2 text-xs font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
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
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ delivery · earnings</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Money in.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Track drops, payouts, and what each route is actually paying.
            </p>
          </div>

          {/* Scoreboard */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
            {[
              { idx: 'S01', label: 'Total earnings', sub: 'This year', value: '₹1,45,000', tone: 'saffron' },
              { idx: 'S02', label: 'This month', sub: '↑ 15% MoM', value: '₹18,500', tone: 'floodlight' },
              { idx: 'S03', label: 'Deliveries', sub: 'This month', value: '342', tone: 'floodlight' },
              { idx: 'S04', label: 'Avg per delivery', sub: 'Rate', value: '₹540', tone: 'saffron' },
            ].map((s) => (
              <div key={s.idx} className="relative bg-base p-6 lg:p-7 group hover:bg-surface/30 transition-colors">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  {s.idx} · {s.sub}
                </div>
                <div className={`mt-4 font-display tnum text-4xl lg:text-5xl leading-none ${s.tone === 'saffron' ? 'text-saffron' : 'text-floodlight'}`}>
                  {s.value}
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

          {/* Tab content */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ trend</div>
                <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Earnings overview</h2>
                <div className="h-64 rounded-xl pitch-grid border border-line flex items-center justify-center">
                  <p className="text-sm text-floodlight/60">Earnings chart visualization</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ routes</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Top performing routes</h2>
                  <div className="space-y-1">
                    {[
                      { label: 'Connaught Place ↔ South Delhi', value: '₹4,500' },
                      { label: 'Dwarka ↔ Noida', value: '₹3,800' },
                      { label: 'Gurgaon ↔ Faridabad', value: '₹3,200' },
                      { label: 'South Delhi ↔ Gurgaon', value: '₹2,900' },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center justify-between py-3 border-b border-line last:border-0">
                        <div className="text-sm text-floodlight">{row.label}</div>
                        <div className="font-display tnum text-saffron text-lg">{row.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ monthly</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Monthly breakdown</h2>
                  <div className="space-y-4">
                    {[
                      { label: 'April 2024', value: '₹18,500', pct: 95 },
                      { label: 'March 2024', value: '₹16,100', pct: 83 },
                      { label: 'February 2024', value: '₹14,800', pct: 76 },
                      { label: 'January 2024', value: '₹13,200', pct: 68 },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex items-baseline justify-between mb-1.5">
                          <span className="text-sm text-floodlight">{row.label}</span>
                          <span className="font-display tnum text-floodlight">{row.value}</span>
                        </div>
                        <div className="h-1.5 bg-line rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${row.pct}%`, background: 'var(--color-saffron)' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payouts' && (
            <div className="space-y-5">
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ payouts</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Payout history</h2>
                </div>
                <button className="btn-lime" style={{ background: 'var(--color-saffron)' }}>Request payout</button>
              </div>

              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-line">
                        {['Date', 'Amount', 'Method', 'Status', 'Reference'].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { date: 'Apr 25, 2024', amt: '₹12,400', method: 'Bank Transfer', ref: 'TXN-DLV-2024-001234' },
                        { date: 'Mar 25, 2024', amt: '₹14,750', method: 'Bank Transfer', ref: 'TXN-DLV-2024-001122' },
                        { date: 'Feb 25, 2024', amt: '₹11,300', method: 'Bank Transfer', ref: 'TXN-DLV-2024-001010' },
                        { date: 'Jan 25, 2024', amt: '₹9,800', method: 'Bank Transfer', ref: 'TXN-DLV-2024-000987' },
                      ].map((row) => (
                        <tr key={row.ref} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                          <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">{row.date}</td>
                          <td className="px-5 py-3.5 text-sm font-display tnum text-floodlight">{row.amt}</td>
                          <td className="px-5 py-3.5 text-sm text-floodlight">{row.method}</td>
                          <td className="px-5 py-3.5">
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border border-lime/40 text-lime bg-lime/10">
                              <span className="w-1 h-1 rounded-full bg-current" />
                              Completed
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-xs font-mono text-muted">{row.ref}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ account</div>
                  <h3 className="mt-1 font-display text-floodlight text-xl mb-4">Account details</h3>
                  <dl className="text-sm space-y-2">
                    <div className="flex justify-between py-2 border-b border-line"><dt className="text-floodlight/60">Holder</dt><dd className="text-floodlight">Rahul Sharma</dd></div>
                    <div className="flex justify-between py-2 border-b border-line"><dt className="text-floodlight/60">Bank</dt><dd className="text-floodlight">HDFC Bank</dd></div>
                    <div className="flex justify-between py-2"><dt className="text-floodlight/60">Account</dt><dd className="font-mono text-floodlight">XXXXXX5678</dd></div>
                  </dl>
                </div>
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ schedule</div>
                  <h3 className="mt-1 font-display text-floodlight text-xl mb-4">Payout schedule</h3>
                  <dl className="text-sm space-y-2">
                    <div className="flex justify-between py-2 border-b border-line"><dt className="text-floodlight/60">Cycle</dt><dd className="text-floodlight">Weekly · Fridays</dd></div>
                    <div className="flex justify-between py-2 border-b border-line"><dt className="text-floodlight/60">Minimum</dt><dd className="font-display tnum text-floodlight">₹500</dd></div>
                    <div className="flex justify-between py-2"><dt className="text-floodlight/60">Processing</dt><dd className="text-floodlight">1–2 business days</dd></div>
                  </dl>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ delivery</div>
                  <h3 className="mt-1 font-display text-floodlight text-xl mb-5">Delivery performance</h3>
                  <div className="h-64 rounded-xl pitch-grid border border-line flex items-center justify-center">
                    <p className="text-sm text-floodlight/60">Performance chart</p>
                  </div>
                </div>
                <div className="card p-6 lg:p-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ time</div>
                  <h3 className="mt-1 font-display text-floodlight text-xl mb-5">Delivery time analysis</h3>
                  <div className="h-64 rounded-xl pitch-grid border border-line flex items-center justify-center">
                    <p className="text-sm text-floodlight/60">Time analysis chart</p>
                  </div>
                </div>
              </div>

              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ metrics</div>
                <h3 className="mt-1 font-display text-floodlight text-xl mb-5">Performance metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
                  {[
                    { idx: 'M01', label: 'Avg rating', value: '4.7', tone: 'saffron' },
                    { idx: 'M02', label: 'On-time delivery', value: '98%', tone: 'floodlight' },
                    { idx: 'M03', label: 'Total deliveries', value: '342', tone: 'floodlight' },
                  ].map((m) => (
                    <div key={m.idx} className="bg-base p-6 text-center">
                      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{m.idx}</div>
                      <div className={`mt-3 font-display tnum text-4xl ${m.tone === 'saffron' ? 'text-saffron' : 'text-floodlight'}`}>
                        {m.value}
                      </div>
                      <div className="mt-2 text-floodlight/70 text-sm">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ feedback</div>
                <h3 className="mt-1 font-display text-floodlight text-xl mb-5">Recent feedback</h3>
                <div className="space-y-1">
                  {[
                    { from: 'Sports Hub Delhi', stars: 5, body: '"Fast and reliable delivery service. Package arrived in perfect condition."', date: 'May 10, 2024' },
                    { from: 'Cricket World Store', stars: 4, body: '"Good service, delivery person was polite and professional."', date: 'May 8, 2024' },
                    { from: 'Tennis Pro Shop', stars: 5, body: '"Excellent delivery service. Will definitely use again."', date: 'May 5, 2024' },
                  ].map((f, i) => (
                    <div key={i} className="py-4 border-b border-line last:border-0">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-floodlight">{f.from}</div>
                        <div className="font-mono text-sm text-saffron">
                          {'★'.repeat(f.stars)}<span className="text-muted">{'★'.repeat(5 - f.stars)}</span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-floodlight/75">{f.body}</p>
                      <p className="mt-1 text-xs font-mono text-muted">{f.date}</p>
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

export default DeliveryEarningsPage;
