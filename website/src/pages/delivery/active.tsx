import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/Layout';

const DELIVERIES = [
  {
    title: 'Cricket Kit Delivery',
    customer: 'Rahul Sharma, 42 MG Road, Mumbai',
    order: 'ORD-789456',
    placed: 'Jan 10, 2026',
    status: 'On the way',
    amount: '₹1,200',
    primaryAction: 'Start navigation',
    secondaryAction: 'Contact customer',
    final: 'Mark delivered',
  },
  {
    title: 'Tennis Racket Delivery',
    customer: 'Priya Patel, 15 Park Street, Kolkata',
    order: 'ORD-123789',
    placed: 'Jan 10, 2026',
    status: 'Pending pickup',
    amount: '₹850',
    primaryAction: 'Go to pickup',
    secondaryAction: 'Contact store',
    final: null,
  },
  {
    title: 'Yoga Mat Delivery',
    customer: 'Amit Kumar, 23 Connaught Place, Delhi',
    order: 'ORD-456123',
    placed: 'Jan 10, 2026',
    status: 'On the way',
    amount: '₹600',
    primaryAction: 'Start navigation',
    secondaryAction: 'Contact customer',
    final: 'Mark delivered',
  },
];

const statusClass = (s: string) => {
  if (s === 'On the way') return 'border-saffron/40 text-saffron bg-saffron/10';
  if (s === 'Pending pickup') return 'border-saffron/40 text-saffron bg-saffron/10';
  if (s === 'Delivered') return 'border-lime/40 text-lime bg-lime/10';
  return 'border-line text-floodlight bg-surface-2/40';
};

export default function DeliveryActive() {
  return (
    <Layout title="Active Deliveries - TeamUp India" description="Manage your active deliveries and track progress">
      <Head>
        <title>Active Deliveries - TeamUp India</title>
        <meta name="description" content="Manage your active deliveries and track progress" />
      </Head>

      <div className="min-h-screen bg-base text-floodlight">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ delivery · active</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Active drops.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Pick up, navigate, and clear every package on your route.
            </p>
          </div>

          {/* Status filter row */}
          <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ current deliveries</div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Status</span>
              <select className="px-3 py-2 rounded-lg bg-base border border-line text-floodlight text-xs font-mono uppercase tracking-[0.18em] focus:outline-none focus:border-saffron transition-colors">
                <option>All</option>
                <option>On the way</option>
                <option>Pending pickup</option>
                <option>Delivered</option>
              </select>
            </div>
          </div>

          {/* Delivery cards */}
          <div className="space-y-4 mb-10">
            {DELIVERIES.map((d) => (
              <div key={d.order} className="card p-6 lg:p-7">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ {d.order}</div>
                    <h3 className="mt-2 font-display text-floodlight text-xl">{d.title}</h3>
                    <p className="mt-2 text-sm text-floodlight/75">To · {d.customer}</p>
                    <p className="mt-1 text-xs font-mono text-muted">Placed {d.placed}</p>
                  </div>
                  <div className="md:text-right flex flex-row md:flex-col md:items-end items-center gap-3">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1 rounded-full border ${statusClass(d.status)}`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {d.status}
                    </span>
                    <span className="font-display tnum text-saffron text-xl">{d.amount}</span>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap justify-between gap-3 pt-4 border-t border-line">
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3.5 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] border border-lime/40 text-lime hover:bg-lime/10 transition-colors">
                      {d.primaryAction}
                    </button>
                    <button className="px-3.5 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] border border-line text-floodlight hover:border-saffron hover:text-saffron transition-colors">
                      {d.secondaryAction}
                    </button>
                  </div>
                  {d.final ? (
                    <button className="px-3.5 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] border border-saffron text-base bg-saffron hover:opacity-90 transition-opacity">
                      {d.final}
                    </button>
                  ) : (
                    <button className="px-3.5 py-2 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] border border-line text-muted opacity-60 cursor-not-allowed">
                      Mark delivered
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Performance scoreboard */}
          <div className="mb-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ delivery performance</div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
              {[
                { idx: 'P01', label: 'Deliveries today', value: '24', tone: 'floodlight' },
                { idx: 'P02', label: 'Earnings today', value: '₹6,500', tone: 'saffron' },
                { idx: 'P03', label: 'On-time rate', value: '98%', tone: 'floodlight' },
                { idx: 'P04', label: 'Avg rating', value: '4.9', tone: 'saffron' },
              ].map((s) => (
                <div key={s.idx} className="bg-base p-6">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{s.idx}</div>
                  <div className={`mt-3 font-display tnum text-3xl lg:text-4xl leading-none ${s.tone === 'saffron' ? 'text-saffron' : 'text-floodlight'}`}>
                    {s.value}
                  </div>
                  <div className="mt-3 text-floodlight/75 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Route map placeholder */}
          <div className="card p-6 lg:p-8 mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ route</div>
            <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Today's route</h3>
            <div className="h-64 rounded-xl pitch-grid border border-line flex items-center justify-center">
              <div className="text-center">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Map</div>
                <p className="mt-2 text-sm text-floodlight/60">Live route with delivery pins</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="card p-8 lg:p-10 relative overflow-hidden">
            <div className="floodlight absolute inset-0 pointer-events-none opacity-50" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron">/ more drops</div>
                <h2 className="mt-2 display text-floodlight text-3xl">Ready for more deliveries?</h2>
                <p className="mt-2 text-floodlight/70 max-w-xl">
                  Go online to start receiving new assignments straight to your queue.
                </p>
              </div>
              <div className="flex gap-3">
                <button className="btn-lime" style={{ background: 'var(--color-saffron)' }}>Go online</button>
                <Link href="/delivery/history" className="btn-ghost">View history</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
