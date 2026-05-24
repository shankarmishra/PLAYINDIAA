import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

interface AnalyticsData {
  totalUsers: number;
  totalCoaches: number;
  totalStores: number;
  totalDelivery: number;
  userDistribution: {
    players: number;
    coaches: number;
    stores: number;
    delivery: number;
  };
}

const AdminAnalytics = () => {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalUsers: 0,
    totalCoaches: 0,
    totalStores: 0,
    totalDelivery: 0,
    userDistribution: {
      players: 0,
      coaches: 0,
      stores: 0,
      delivery: 0,
    },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [timeRange, setTimeRange] = useState('30');

  useEffect(() => {
    const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
    const adminData = typeof window !== 'undefined' ? localStorage.getItem('admin') : null;

    if (!adminToken || !adminData) {
      router.push('/admin/login');
      return;
    }

    try {
      setAdminInfo(JSON.parse(adminData));
    } catch (e) {
      console.error('Error parsing admin data:', e);
    }

    fetchAnalytics();
  }, [router, timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      // Helper function to safely parse JSON response
      const parseResponse = async (response: Response) => {
        // Handle non-OK responses gracefully
        if (!response.ok) {
          try {
            // Safely get content type - handle cases where headers might be undefined
            const contentType = response.headers?.get?.('content-type') || null;
            if (contentType && contentType.includes('application/json')) {
              const errorData = await response.json();
              const errorMessage = errorData.message || errorData.error || `HTTP error! status: ${response.status}`;
              
              // Handle rate limiting (429) gracefully
              if (response.status === 429) {
                console.warn('Rate limited:', errorMessage);
                return { data: { users: [] }, success: false, message: 'Too many requests, please try again later.' };
              }
              
              // Handle permission errors gracefully
              if (response.status === 403 || errorMessage.includes('permission') || errorMessage.includes('Access denied')) {
                console.warn('Permission error:', errorMessage);
                return { data: { users: [] }, success: false, message: errorMessage };
              }
              
              // For authentication errors, redirect to login
              if (response.status === 401) {
                if (typeof window !== 'undefined') {
                  localStorage.removeItem('adminToken');
                  localStorage.removeItem('admin');
                  window.location.href = '/admin/login';
                }
                throw new Error('Session expired. Please login again.');
              }
              
              throw new Error(errorMessage);
            } else {
              const text = await response.text();
              throw new Error(text || `HTTP error! status: ${response.status}`);
            }
          } catch (parseError: any) {
            throw new Error(parseError.message || `Request failed with status ${response.status}`);
          }
        }
        
        // Parse successful response
        // Safely get content type - handle cases where headers might be undefined
        const contentType = response.headers?.get?.('content-type') || null;
        if (contentType && !contentType.includes('application/json')) {
          const text = await response.text();
          throw new Error(text || 'Invalid response from server');
        }
        
        // If no content type header, try to parse as JSON anyway
        return await response.json();
      };

      // Helper to fetch with delay to avoid rate limiting
      const fetchWithDelay = async (url: string, delay: number) => {
        await new Promise(resolve => setTimeout(resolve, delay));
        return fetch(url, {
          headers: { 'Authorization': `Bearer ${adminToken}` }
        });
      };

      // Fetch all users by role - with delays to avoid rate limiting
      const usersRes = await fetchWithDelay(`${backendUrl}/api/users?role=user`, 0);
      const coachesRes = await fetchWithDelay(`${backendUrl}/api/users?role=coach`, 500);
      const storesRes = await fetchWithDelay(`${backendUrl}/api/users?role=seller`, 1000);
      const deliveryRes = await fetchWithDelay(`${backendUrl}/api/users?role=delivery`, 1500);

      const [usersData, coachesData, storesData, deliveryData] = await Promise.all([
        parseResponse(usersRes),
        parseResponse(coachesRes),
        parseResponse(storesRes),
        parseResponse(deliveryRes),
      ]);

      const totalUsers = usersData.data?.users?.length || usersData.data?.length || 0;
      const totalCoaches = coachesData.data?.users?.length || coachesData.data?.length || 0;
      const totalStores = storesData.data?.users?.length || storesData.data?.length || 0;
      const totalDelivery = deliveryData.data?.users?.length || deliveryData.data?.length || 0;

      const total = totalUsers + totalCoaches + totalStores + totalDelivery;

      setAnalytics({
        totalUsers,
        totalCoaches,
        totalStores,
        totalDelivery,
        userDistribution: {
          players: total > 0 ? Math.round((totalUsers / total) * 100) : 0,
          coaches: total > 0 ? Math.round((totalCoaches / total) * 100) : 0,
          stores: total > 0 ? Math.round((totalStores / total) * 100) : 0,
          delivery: total > 0 ? Math.round((totalDelivery / total) * 100) : 0,
        },
      });

      setError(null);
    } catch (err: any) {
      console.error('Error fetching analytics:', err);
      setError(err.message || 'Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(2)} L`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const grandTotal = analytics.totalUsers + analytics.totalCoaches + analytics.totalStores + analytics.totalDelivery;

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Analytics — PlayIndia Admin</title>
        <meta name="description" content="Admin panel for platform analytics and reporting" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ analytics · {timeRange}d</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Stadium pulse.</h1>
            <p className="mt-3 text-floodlight/70 text-base">Network composition, role mix and roster trends.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-base border border-line text-floodlight px-4 py-2.5 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30 text-sm"
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
            <button
              onClick={fetchAnalytics}
              className="btn-ghost !py-2.5 !px-4 text-xs"
            >
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div role="alert" className="mb-8 flex gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-5 py-4 text-sm text-floodlight">
            <svg viewBox="0 0 20 20" className="w-5 h-5 mt-0.5 flex-shrink-0 text-saffron" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM10 6v5M10 14v.01" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="font-display uppercase text-xs tracking-wider text-saffron mb-1">Network error</p>
              <p>{error}</p>
              {error.includes('permission') && (
                <p className="mt-2 text-xs text-muted">Ensure you’re signed in with an admin operator account.</p>
              )}
            </div>
            <button onClick={fetchAnalytics} className="link-athletic text-saffron flex-shrink-0">Retry →</button>
          </div>
        )}

        {loading ? (
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-lime animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Polling the network…</p>
          </div>
        ) : (
          <>
            {/* Metrics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
              <div className="relative bg-base p-6 lg:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S01 · players</div>
                <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{formatNumber(analytics.totalUsers)}</div>
                <div className="mt-3 text-floodlight/75 text-sm">Total players</div>
              </div>
              <div className="relative bg-base p-6 lg:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S02 · coaches</div>
                <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{formatNumber(analytics.totalCoaches)}</div>
                <div className="mt-3 text-floodlight/75 text-sm">Total coaches</div>
              </div>
              <div className="relative bg-base p-6 lg:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S03 · stores</div>
                <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{formatNumber(analytics.totalStores)}</div>
                <div className="mt-3 text-floodlight/75 text-sm">Total stores</div>
              </div>
              <div className="relative bg-base p-6 lg:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S04 · delivery</div>
                <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{formatNumber(analytics.totalDelivery)}</div>
                <div className="mt-3 text-floodlight/75 text-sm">Delivery partners</div>
              </div>
            </div>

            {/* User Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              <div className="card p-6 lg:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ distribution</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Role mix</h3>
                <div className="space-y-5">
                  {[
                    { label: 'Players', value: analytics.userDistribution.players, tone: 'lime' },
                    { label: 'Coaches', value: analytics.userDistribution.coaches, tone: 'lime' },
                    { label: 'Stores', value: analytics.userDistribution.stores, tone: 'saffron' },
                    { label: 'Delivery', value: analytics.userDistribution.delivery, tone: 'saffron' },
                  ].map((row) => (
                    <div key={row.label}>
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="text-sm text-floodlight">{row.label}</span>
                        <span className="font-display tnum text-lg text-floodlight">{row.value}<span className="text-muted text-sm">%</span></span>
                      </div>
                      <div className="h-1.5 bg-line rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${row.value}%`,
                            background: row.tone === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 lg:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ roster</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Role headcount</h3>
                <div className="space-y-1">
                  {[
                    { label: 'Total users', value: grandTotal, accent: true },
                    { label: 'Active coaches', value: analytics.totalCoaches },
                    { label: 'Active stores', value: analytics.totalStores },
                    { label: 'Delivery partners', value: analytics.totalDelivery },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center py-3 border-b border-line last:border-0">
                      <span className="text-floodlight text-sm">{row.label}</span>
                      <span className={`font-display tnum text-xl ${row.accent ? 'text-lime' : 'text-floodlight'}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 lg:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ actions</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Operator tools</h3>
                <div className="space-y-3">
                  <button className="btn-ghost w-full justify-center text-xs">Export report</button>
                  <button className="btn-ghost w-full justify-center text-xs">Generate analytics</button>
                  <button className="btn-lime w-full justify-center text-xs">View details</button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminAnalytics;
