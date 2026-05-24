import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/Layout';

const TABS = ['New', 'Upcoming', 'Completed', 'Cancelled'];

const SAMPLE = [
  { name: 'Rahul Sharma', email: 'rahul.s@example.com', sport: 'Cricket', when: 'Jan 10, 2026 · 3:00 PM', duration: '1h', status: 'Pending' },
  { name: 'Priya Patel', email: 'priya.p@example.com', sport: 'Tennis', when: 'Jan 12, 2026 · 10:00 AM', duration: '1.5h', status: 'Confirmed' },
  { name: 'Amit Kumar', email: 'amit.k@example.com', sport: 'Badminton', when: 'Jan 15, 2026 · 4:30 PM', duration: '1h', status: 'Confirmed' },
];

const statusClass = (s: string) => {
  if (s === 'Confirmed' || s === 'Completed') return 'border-lime/40 text-lime bg-lime/10';
  if (s === 'Pending') return 'border-saffron/40 text-saffron bg-saffron/10';
  return 'border-line text-floodlight bg-surface-2/40';
};

export default function CoachBookings() {
  return (
    <Layout title="Coach Bookings - TeamUp India" description="Manage your coaching bookings and sessions">
      <Head>
        <title>Coach Bookings - TeamUp India</title>
        <meta name="description" content="Manage your coaching bookings and sessions" />
      </Head>

      <div className="min-h-screen bg-base text-floodlight">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ coach · bookings</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Bookings desk.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Accept, reschedule, and track every coaching slot on your calendar.
            </p>
          </div>

          {/* Tab strip */}
          <div className="mb-6 flex gap-2 overflow-x-auto -mx-1 px-1 border-b border-line pb-3">
            {TABS.map((tab, idx) => (
              <button
                key={tab}
                className={`flex-shrink-0 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] transition-colors border ${
                  idx === 0
                    ? 'bg-lime text-base border-lime'
                    : 'bg-base text-floodlight/80 border-line hover:border-lime/60'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Bookings table */}
          <div className="card overflow-hidden mb-10">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-line">
                    {['Player', 'Sport', 'Date & Time', 'Duration', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE.map((row) => (
                    <tr key={row.email} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-surface-2 border border-line flex items-center justify-center font-display text-floodlight text-sm">
                            {row.name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-sm text-floodlight">{row.name}</div>
                            <div className="text-xs font-mono text-muted">{row.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-floodlight">{row.sport}</td>
                      <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">{row.when}</td>
                      <td className="px-5 py-3.5 text-xs font-mono text-muted">{row.duration}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusClass(row.status)}`}>
                          <span className="w-1 h-1 rounded-full bg-current" />
                          {row.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        {row.status === 'Pending' ? (
                          <>
                            <button className="link-athletic text-lime mr-4">Accept →</button>
                            <button className="link-athletic text-saffron">Reject →</button>
                          </>
                        ) : (
                          <>
                            <button className="link-athletic text-lime mr-4">View →</button>
                            <button className="link-athletic text-floodlight/70">Reschedule →</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Booking actions */}
          <div className="mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ booking actions</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { title: 'Review pending', body: 'Triage incoming requests and lock them in.', cta: 'Review pending', icon: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' },
                { title: 'Schedule sessions', body: 'Block time in advance for repeat students.', cta: 'Add session', icon: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z' },
                { title: 'Calendar', body: 'See the week, drag to adjust, or open new slots.', cta: 'Open calendar', href: '/coach/availability', icon: 'M3 12h18M12 3v18' },
              ].map((c) => (
                <div key={c.title} className="card p-6">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-lime" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={c.icon} />
                  </svg>
                  <h3 className="mt-4 font-display text-floodlight text-lg">{c.title}</h3>
                  <p className="mt-2 text-sm text-floodlight/70">{c.body}</p>
                  {c.href ? (
                    <Link href={c.href} className="mt-5 inline-flex link-athletic text-lime">
                      {c.cta} →
                    </Link>
                  ) : (
                    <button className="mt-5 link-athletic text-lime">
                      {c.cta} →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA card */}
          <div className="card p-8 lg:p-10 relative overflow-hidden">
            <div className="floodlight absolute inset-0 pointer-events-none opacity-50" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">/ optimize</div>
                <h2 className="mt-2 display text-floodlight text-3xl">Get more bookings.</h2>
                <p className="mt-2 text-floodlight/70 max-w-xl">
                  Open up your availability and pricing — players see live slots and book in seconds.
                </p>
              </div>
              <div className="flex gap-3">
                <Link href="/coach/availability" className="btn-lime">Set availability</Link>
                <Link href="/coach/settings" className="btn-ghost">Settings</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
