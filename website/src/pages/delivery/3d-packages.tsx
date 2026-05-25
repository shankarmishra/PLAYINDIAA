import React from 'react';
import Head from 'next/head';
import DeliveryLayout from '../../components/DeliveryLayout';

const PACKAGES = [
  {
    code: 'P1',
    name: 'Starter drop',
    duration: '1 month',
    sports: '1 sport',
    note: 'Single-sport intro pack — perfect for first-time customers trying immersive practice.',
  },
  {
    code: 'P2',
    name: 'Pro kit',
    duration: '3 months',
    sports: '3 sports',
    note: 'Cross-train across three sports. Most popular pick for active households.',
    highlight: true,
  },
  {
    code: 'P3',
    name: 'Elite season',
    duration: '6 months',
    sports: 'All sports',
    note: 'Full catalogue access. Skip the upgrades, get every module unlocked.',
  },
  {
    code: 'P4',
    name: 'Team locker',
    duration: '3 months',
    sports: 'Up to 10 users',
    note: 'Built for academies and apartment teams — one drop, many seats.',
  },
];

const RECENT = [
  { id: 'ORD-001234', customer: 'Rahul Sharma',  pack: 'Pro kit',       status: 'delivered',  date: '15 May' },
  { id: 'ORD-001233', customer: 'Priya Patel',   pack: 'Starter drop',  status: 'in_transit', date: '14 May' },
  { id: 'ORD-001232', customer: 'Amit Kumar',    pack: 'Elite season',  status: 'processing', date: '12 May' },
  { id: 'ORD-001231', customer: 'Sneha Gupta',   pack: 'Team locker',   status: 'delivered',  date: '10 May' },
];

const STATUS_STYLES: Record<string, { dot: string; chip: string; label: string }> = {
  delivered:  { dot: 'bg-pitch',    chip: 'bg-pitch/15 text-pitch',       label: 'Delivered' },
  in_transit: { dot: 'bg-saffron',  chip: 'bg-saffron/15 text-saffron',   label: 'In transit' },
  processing: { dot: 'bg-floodlight', chip: 'bg-floodlight/10 text-floodlight', label: 'Processing' },
};

const Delivery3DPackagesPage = () => {
  return (
    <DeliveryLayout title="3D packages — Delivery panel" description="Deliver immersive 3D sport experiences along with equipment">
      <Head>
        <title>3D packages — Delivery panel</title>
      </Head>

      <section className="relative overflow-hidden border-b border-line">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ delivery · 3d packages</div>
          <h1 className="display-tight text-floodlight text-4xl lg:text-6xl leading-[0.92]">
            More than<br /><span className="text-saffron">a parcel.</span>
          </h1>
          <p className="mt-5 text-floodlight/70 text-base max-w-xl">
            Hand over a bat. Then hand over the booth code. PlayIndia 3D packs ride along with every equipment drop — same trip, double the value.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ shelf · 04 packs</div>
            <div className="grid sm:grid-cols-2 gap-4">
              {PACKAGES.map((p) => (
                <article key={p.code} className={`card p-6 relative ${p.highlight ? 'ring-2 ring-saffron' : ''}`}>
                  {p.highlight && (
                    <span className="absolute -top-2.5 left-6 text-[10px] font-mono uppercase tracking-[0.22em] bg-saffron text-base px-2 py-0.5 rounded-full">Most picked</span>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{p.code} · pack</span>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-saffron">Live</span>
                  </div>
                  <h3 className="mt-3 font-display text-floodlight text-xl leading-tight">{p.name}</h3>
                  <p className="mt-2 text-floodlight/70 text-sm leading-relaxed">{p.note}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-line text-[11px] font-mono">
                    <div>
                      <dt className="uppercase tracking-[0.18em] text-muted mb-0.5">Duration</dt>
                      <dd className="text-floodlight">{p.duration}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.18em] text-muted mb-0.5">Access</dt>
                      <dd className="text-floodlight">{p.sports}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ rider upside</div>
              <ul className="space-y-3 text-sm text-floodlight/85 leading-relaxed">
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Bigger ticket per drop = bigger payout</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Extra bundle attached, same route</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Higher tip rate from happy customers</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Edge over generic courier riders</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Plug into PlayIndia community</li>
              </ul>
            </div>

            <div className="card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ this quarter</div>
              <Bar label="Packs delivered" value={842} max={1200} />
              <Bar label="Customer sat" value={94} max={100} suffix="%" />
              <Bar label="Repeat customers" value={68} max={100} suffix="%" />
            </div>
          </aside>
        </div>

        <div className="mt-14">
          <div className="flex items-baseline justify-between mb-5">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-1">/ recent drops</div>
              <h2 className="display text-floodlight text-2xl lg:text-3xl">Your last four packages.</h2>
            </div>
            <button className="link-athletic text-saffron text-[10px]">All drops</button>
          </div>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-surface/60 border-b border-line">
                  <tr className="text-left font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <th className="px-5 py-3.5">Order</th>
                    <th className="px-5 py-3.5">Customer</th>
                    <th className="px-5 py-3.5">Pack</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {RECENT.map((r) => {
                    const s = STATUS_STYLES[r.status];
                    return (
                      <tr key={r.id} className="text-sm hover:bg-surface/40 transition-colors">
                        <td className="px-5 py-4 font-mono text-saffron">{r.id}</td>
                        <td className="px-5 py-4 text-floodlight">{r.customer}</td>
                        <td className="px-5 py-4 text-floodlight">{r.pack}</td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] ${s.chip}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />{s.label}
                          </span>
                        </td>
                        <td className="px-5 py-4 font-mono text-floodlight/80">{r.date}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </DeliveryLayout>
  );
};

const Bar: React.FC<{ label: string; value: number; max: number; suffix?: string }> = ({ label, value, max, suffix }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-floodlight/85 mb-1.5">
        <span>{label}</span>
        <span className="text-saffron">{value.toLocaleString('en-IN')}{suffix || ''}</span>
      </div>
      <div className="h-1.5 bg-base rounded-full border border-line overflow-hidden">
        <div className="h-full bg-saffron rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

export default Delivery3DPackagesPage;
