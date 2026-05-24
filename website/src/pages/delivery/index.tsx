import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ApiService } from '../../utils/api';

interface DeliveryData {
  delivery: any;
  stats: {
    activeDeliveries: number;
    todayEarnings: number;
    completedToday: number;
    avgRating: number;
    totalEarnings: number;
    monthlyEarnings: number;
  };
  sections: {
    activeDeliveries: any[];
    recentEarnings: any[];
  };
}

const DeliveryDashboard = () => {
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<DeliveryData | null>(null);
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

          // Check if user is a delivery partner
          if (userData.role !== 'delivery') {
            router.push('/');
            return;
          }

          // Check if account is approved
          if (userData.status !== 'active') {
            router.push('/registration-status');
            return;
          }

          // Set dashboard data based on delivery profile
          setDashboardData({
            delivery: userData.roleData || {},
            stats: {
              activeDeliveries: 0,
              todayEarnings: 0,
              completedToday: 0,
              avgRating: 0,
              totalEarnings: userData.roleData?.earnings?.total || 0,
              monthlyEarnings: 0
            },
            sections: {
              activeDeliveries: [],
              recentEarnings: []
            }
          });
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
    activeDeliveries: 0,
    todayEarnings: 0,
    completedToday: 0,
    avgRating: 0,
    totalEarnings: 0,
    monthlyEarnings: 0
  };

  const activeDeliveries = dashboardData?.sections?.activeDeliveries || [];
  const recentEarnings = dashboardData?.sections?.recentEarnings || [];
  const deliveryInfo = dashboardData?.delivery || {};

  const NAV_LINKS = [
    { href: '/delivery', label: 'Dashboard' },
    { href: '/delivery/active', label: 'Active' },
    { href: '/delivery/history', label: 'History' },
    { href: '/delivery/earnings', label: 'Earnings' },
    { href: '/delivery/profile', label: 'Profile' },
    { href: '/delivery/documents', label: 'Documents' },
    { href: '/delivery/settings', label: 'Settings' },
  ];

  const DeliveryShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Delivery Dashboard - TeamUp India</title>
        <meta name="description" content="Manage your deliveries on TeamUp India" />
      </Head>
      <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-3.5 flex items-center gap-6">
          <Link href="/delivery" className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ delivery</span>
            <span className="font-display text-floodlight text-lg leading-none">PlayIndia</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1 ml-4 flex-1">
            {NAV_LINKS.map((l) => {
              const active = l.href === '/delivery' ? router.pathname === '/delivery' : router.pathname === l.href || router.pathname.startsWith(l.href + '/');
              return (
                <Link key={l.href} href={l.href} className={`px-3 py-2 text-xs font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                  active ? 'text-base bg-saffron' : 'text-floodlight/70 hover:text-floodlight hover:bg-surface-2/60'
                }`}>{l.label}</Link>
              );
            })}
          </nav>
          <nav className="lg:hidden flex items-center gap-1 overflow-x-auto flex-1 -mx-1 px-1">
            {NAV_LINKS.map((l) => {
              const active = l.href === '/delivery' ? router.pathname === '/delivery' : router.pathname === l.href || router.pathname.startsWith(l.href + '/');
              return (
                <Link key={l.href} href={l.href} className={`flex-shrink-0 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                  active ? 'text-base bg-saffron' : 'text-floodlight/70 bg-surface-2/40'
                }`}>{l.label}</Link>
              );
            })}
          </nav>
          <button onClick={handleLogout} className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full border border-line text-xs font-mono uppercase tracking-[0.18em] text-floodlight/80 hover:border-saffron hover:text-saffron transition-colors">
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
      <DeliveryShell>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Locating the next drop…</p>
          </div>
        </div>
      </DeliveryShell>
    );
  }

  if (error) {
    return (
      <DeliveryShell>
        <div className="max-w-3xl mx-auto px-5 lg:px-8 py-16">
          <div className="card p-8 lg:p-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ delivery · error</div>
            <h2 className="display text-floodlight text-3xl mb-4">Couldn’t load the dashboard.</h2>
            <p className="mb-6 text-floodlight/70 text-sm">{error}</p>
            <Link href="/login" className="btn-lime" style={{ background: 'var(--color-saffron)' }}>Go to login</Link>
          </div>
        </div>
      </DeliveryShell>
    );
  }

  return (
    <DeliveryShell>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ delivery · dashboard</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">
            Welcome back, {user?.name?.split(' ')[0] || 'Partner'}.
          </h1>
          <p className="mt-3 text-floodlight/70 max-w-2xl">
            Live drops, the cash you’ve made, and what’s queued for today.
          </p>
          {deliveryInfo.vehicle?.type && (
            <div className="mt-4 inline-flex items-center gap-2 chip" style={{ borderColor: 'rgba(255,107,53,0.4)', background: 'rgba(255,107,53,0.08)' }}>
              <span className="chip-dot" style={{ background: 'var(--color-saffron)', boxShadow: '0 0 10px var(--color-saffron)' }} />
              Vehicle · {deliveryInfo.vehicle.type}
            </div>
          )}
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
          {[
            { idx: 'S01', label: 'Active deliveries', sub: 'In progress', value: stats.activeDeliveries.toString(), tone: stats.activeDeliveries > 0 ? 'saffron' : 'floodlight' },
            { idx: 'S02', label: "Today's earnings", sub: 'Earned today', value: `₹${stats.todayEarnings.toLocaleString()}`, tone: 'saffron' },
            { idx: 'S03', label: 'Completed today', sub: 'Drops', value: stats.completedToday.toString(), tone: 'floodlight' },
            { idx: 'S04', label: 'Total earnings', sub: 'All time', value: `₹${stats.totalEarnings.toLocaleString()}`, tone: 'floodlight' },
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

        {/* Quick actions */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ quick actions</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { href: '/delivery/active', label: 'View active', icon: 'M3 7h18l-2 13H5L3 7ZM8 7V5a4 4 0 0 1 8 0v2' },
              { href: '/delivery/earnings', label: 'Track earnings', icon: 'M12 1v22M5 8h11.5a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h12' },
              { href: '/delivery/documents', label: 'Update docs', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M9 13h6M9 17h6' },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="card p-5 group">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-saffron group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d={a.icon} />
                </svg>
                <div className="mt-3 font-display text-floodlight text-base">{a.label}</div>
                <div className="mt-1 font-mono text-[10px] text-muted uppercase tracking-[0.18em]">Open →</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Active deliveries */}
        <div className="mb-10">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ in transit</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl">Active deliveries</h2>
            </div>
            <Link href="/delivery/active" className="link-athletic text-saffron">View all →</Link>
          </div>
          <div className="card overflow-hidden">
            {activeDeliveries.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {['Order', 'Customer', 'Destination', 'Distance', 'Status', ''].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeDeliveries.slice(0, 5).map((delivery: any) => (
                      <tr key={delivery._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 text-sm font-mono text-floodlight">#{delivery.orderId || delivery._id}</td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{delivery.customerName || 'Unknown'}</td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{delivery.destination || 'N/A'}</td>
                        <td className="px-5 py-3.5 text-xs font-mono text-muted">{delivery.distance || 'N/A'}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            delivery.status === 'delivered' ? 'border-lime/40 text-lime bg-lime/10' :
                            delivery.status === 'in_transit' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            delivery.status === 'picked_up' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            'border-line text-floodlight bg-surface-2/40'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {delivery.status || 'Pending'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link href={`/delivery/active/${delivery._id}`} className="link-athletic text-saffron">Track →</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-5 py-14 text-center">
                <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No active drops</div>
                <p className="mt-2 text-floodlight/60 text-sm">Check back soon — new assignments will appear here.</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent earnings */}
        <div>
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ pay window</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl">Recent earnings</h2>
            </div>
            <Link href="/delivery/earnings" className="link-athletic text-saffron">View all →</Link>
          </div>
          {recentEarnings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {recentEarnings.slice(0, 3).map((earning: any, index: number) => (
                <div key={index} className="card p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ daily</div>
                  <h3 className="mt-2 font-display text-floodlight text-lg">
                    {earning.date ? new Date(earning.date).toLocaleDateString() : 'Recent'}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-muted">
                    {earning.completedCount || 0} drops completed
                  </p>
                  <div className="mt-5 font-display tnum text-saffron text-3xl">
                    ₹{earning.amount?.toLocaleString() || '0'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card p-10 text-center">
              <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No earnings yet</div>
              <p className="mt-2 text-floodlight/60 text-sm">Start accepting deliveries to start earning.</p>
            </div>
          )}
        </div>
      </div>
    </DeliveryShell>
  );
};

export default DeliveryDashboard;
