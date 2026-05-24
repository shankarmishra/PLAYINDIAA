import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ApiService } from '../../utils/api';

interface DashboardData {
  coach: any;
  stats: {
    totalSessions: number;
    completedSessions: number;
    totalEarnings: number;
    availableEarnings: number;
    pendingEarnings: number;
    rating: number;
    totalRatings: number;
  };
  sections: {
    recentBookings: any[];
    upcomingBookings: any[];
    recentReviews: any[];
    monthlyEarnings: any[];
  };
}

const CoachDashboard = () => {
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check if user is logged in
        const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
        if (!token) {
          router.push('/login');
          return;
        }

        // Get user info
        const userResponse: any = await ApiService.auth.me();
        if (userResponse.data && userResponse.data.success) {
          const userData = userResponse.data.user;
          setUser(userData);

          // Check if user is a coach
          if (userData.role !== 'coach') {
            router.push('/');
            return;
          }

          // Check if account is approved
          if (userData.status !== 'active') {
            router.push('/registration-status');
            return;
          }

          // Fetch dashboard data
          const dashboardResponse: any = await ApiService.coaches.getDashboard();
          if (dashboardResponse.data && dashboardResponse.data.success) {
            setDashboardData(dashboardResponse.data.data);
          }
        }
      } catch (err: any) {
        console.error('Error fetching dashboard:', err);
        if (err.response?.status === 401) {
          router.push('/login');
        } else {
          setError('Failed to load dashboard data');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('user');
    router.push('/login');
  };

  const stats = dashboardData?.stats || {
    totalSessions: 0,
    completedSessions: 0,
    totalEarnings: 0,
    availableEarnings: 0,
    pendingEarnings: 0,
    rating: 0,
    totalRatings: 0
  };

  const recentBookings = dashboardData?.sections?.recentBookings || [];
  const upcomingBookings = dashboardData?.sections?.upcomingBookings || [];

  const NAV_LINKS = [
    { href: '/coach', label: 'Dashboard' },
    { href: '/coach/availability', label: 'Availability' },
    { href: '/coach/bookings', label: 'Bookings' },
    { href: '/coach/tournaments', label: 'Tournaments' },
    { href: '/coach/profile', label: 'Profile' },
    { href: '/coach/earnings', label: 'Earnings' },
    { href: '/coach/settings', label: 'Settings' },
  ];

  const CoachShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Coach Dashboard - TeamUp India</title>
        <meta name="description" content="Manage your coaching business on TeamUp India" />
      </Head>

      <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-3.5 flex items-center gap-6">
          <Link href="/coach" className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime">/ coach</span>
            <span className="font-display text-floodlight text-lg leading-none">PlayIndia</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1 ml-4 flex-1">
            {NAV_LINKS.map((l) => {
              const active = l.href === '/coach' ? router.pathname === '/coach' : router.pathname === l.href || router.pathname.startsWith(l.href + '/');
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3 py-2 text-xs font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                    active ? 'text-base bg-lime' : 'text-floodlight/70 hover:text-floodlight hover:bg-surface-2/60'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <nav className="lg:hidden flex items-center gap-1 overflow-x-auto flex-1 -mx-1 px-1">
            {NAV_LINKS.map((l) => {
              const active = l.href === '/coach' ? router.pathname === '/coach' : router.pathname === l.href || router.pathname.startsWith(l.href + '/');
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex-shrink-0 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                    active ? 'text-base bg-lime' : 'text-floodlight/70 bg-surface-2/40'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <button
            onClick={handleLogout}
            className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full border border-line text-xs font-mono uppercase tracking-[0.18em] text-floodlight/80 hover:border-lime hover:text-lime transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            Logout
          </button>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );

  if (loading) {
    return (
      <CoachShell>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-lime animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Spinning up your coaching desk…</p>
          </div>
        </div>
      </CoachShell>
    );
  }

  if (error) {
    return (
      <CoachShell>
        <div className="max-w-3xl mx-auto px-5 lg:px-8 py-16">
          <div className="card p-8 lg:p-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ coach · error</div>
            <h2 className="display text-floodlight text-3xl mb-4">Couldn’t load the dashboard.</h2>
            <p className="mb-6 text-floodlight/70 text-sm">{error}</p>
            <Link href="/login" className="btn-lime">Go to login</Link>
          </div>
        </div>
      </CoachShell>
    );
  }

  return (
    <CoachShell>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ coach · dashboard</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">
            Welcome back, {user?.name?.split(' ')[0] || 'Coach'}.
          </h1>
          <p className="mt-3 text-floodlight/70 max-w-2xl">
            Sessions, payouts, and the players in your roster — all in one floodlit view.
          </p>
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
          {[
            { idx: 'S01', label: 'Total sessions', sub: `${stats.completedSessions} completed`, value: stats.totalSessions.toString(), tone: 'floodlight' },
            { idx: 'S02', label: 'Total earnings', sub: `₹${stats.availableEarnings.toLocaleString()} available`, value: `₹${stats.totalEarnings.toLocaleString()}`, tone: 'lime' },
            { idx: 'S03', label: 'Rating', sub: `${stats.totalRatings} reviews`, value: stats.rating > 0 ? stats.rating.toFixed(1) : '—', tone: 'floodlight' },
            { idx: 'S04', label: 'Pending requests', sub: 'Awaiting response', value: upcomingBookings.length.toString(), tone: upcomingBookings.length > 0 ? 'lime' : 'floodlight' },
          ].map((s) => (
            <div key={s.idx} className="relative bg-base p-6 lg:p-7 group hover:bg-surface/30 transition-colors">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                {s.idx} · {s.sub}
              </div>
              <div className={`mt-4 font-display tnum text-4xl lg:text-5xl leading-none ${s.tone === 'lime' ? 'text-lime' : 'text-floodlight'}`}>
                {s.value}
              </div>
              <div className="mt-3 text-floodlight/75 text-sm">{s.label}</div>
              <div className={`mt-5 h-px bg-line transition-colors ${s.tone === 'lime' ? 'group-hover:bg-lime' : 'group-hover:bg-lime'}`} />
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ quick actions</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { href: '/coach/availability', label: 'Set availability', icon: 'M3 7h18M3 12h18M3 17h18M7 3v4M17 3v4' },
              { href: '/coach/tournaments/create', label: 'Create tournament', icon: 'M6 9h12l-2 11H8L6 9ZM9 9V5a3 3 0 0 1 6 0v4' },
              { href: '/coach/earnings', label: 'Withdraw earnings', icon: 'M12 1v22M5 8h11.5a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h12' },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="card p-5 group">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-lime group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={a.icon} />
                </svg>
                <div className="mt-3 font-display text-floodlight text-base">{a.label}</div>
                <div className="mt-1 font-mono text-[10px] text-muted uppercase tracking-[0.18em]">Open →</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent bookings */}
        <div className="mb-10">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ live bookings</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl">Recent bookings</h2>
            </div>
            <Link href="/coach/bookings" className="link-athletic text-lime">View all →</Link>
          </div>
          <div className="card overflow-hidden">
            {recentBookings.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {['Player', 'Sport', 'Date & Time', 'Status', ''].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.slice(0, 5).map((booking: any) => (
                      <tr key={booking._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 text-sm text-floodlight">{booking.userId?.name || 'Unknown player'}</td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{booking.sport || 'N/A'}</td>
                        <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">
                          {booking.schedule?.date ? new Date(booking.schedule.date).toLocaleDateString() : 'N/A'}
                          {booking.schedule?.time && ` · ${booking.schedule.time}`}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            booking.status === 'confirmed' ? 'border-lime/40 text-lime bg-lime/10' :
                            booking.status === 'pending' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            booking.status === 'completed' ? 'border-lime/30 text-lime bg-lime/5' :
                            'border-line text-floodlight bg-surface-2/40'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {booking.status || 'Pending'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link href={`/coach/bookings/${booking._id}`} className="link-athletic text-lime">Open →</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-5 py-14 text-center">
                <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No bookings yet</div>
                <p className="mt-2 text-floodlight/60 text-sm">Open your availability and the requests roll in.</p>
                <Link href="/coach/availability" className="mt-5 inline-flex link-athletic text-lime">
                  Set availability →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming bookings */}
        {upcomingBookings.length > 0 && (
          <div>
            <div className="flex items-end justify-between mb-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ next up</div>
                <h2 className="mt-1 font-display text-floodlight text-2xl">Upcoming bookings</h2>
              </div>
              <Link href="/coach/bookings" className="link-athletic text-lime">View all →</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {upcomingBookings.slice(0, 3).map((booking: any) => (
                <div key={booking._id} className="card p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ session</div>
                  <h3 className="mt-2 font-display text-floodlight text-xl">{booking.userId?.name || 'Unknown player'}</h3>
                  <p className="mt-1 text-sm text-floodlight/70">{booking.sport || 'N/A'}</p>
                  <div className="mt-4 space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-floodlight/60">Date</span>
                      <span className="font-mono text-floodlight">
                        {booking.schedule?.date ? new Date(booking.schedule.date).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-floodlight/60">Time</span>
                      <span className="font-mono text-floodlight">{booking.schedule?.time || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="mt-5 flex justify-between items-center">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                      booking.status === 'confirmed' ? 'border-lime/40 text-lime bg-lime/10' :
                      booking.status === 'pending' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                      'border-line text-floodlight bg-surface-2/40'
                    }`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {booking.status || 'Pending'}
                    </span>
                    <Link href={`/coach/bookings/${booking._id}`} className="link-athletic text-lime">Manage →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </CoachShell>
  );
};

export default CoachDashboard;
