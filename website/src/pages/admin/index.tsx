import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

interface DashboardStats {
  totalUsers: number;
  totalCoaches: number;
  totalStores: number;
  totalDelivery: number;
  pendingCoaches: number;
  pendingStores: number;
  pendingDelivery: number;
  totalRevenue: number;
  todayUsers: number;
  todayBookings: number;
  todayOrders: number;
  todayDeliveries: number;
}

interface RecentActivity {
  _id: string;
  activity: string;
  user: string;
  time: string;
  status: string;
  type: string;
}

const AdminDashboard = () => {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalCoaches: 0,
    totalStores: 0,
    totalDelivery: 0,
    pendingCoaches: 0,
    pendingStores: 0,
    pendingDelivery: 0,
    totalRevenue: 0,
    todayUsers: 0,
    todayBookings: 0,
    todayOrders: 0,
    todayDeliveries: 0,
  });
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminInfo, setAdminInfo] = useState<any>(null);

  useEffect(() => {
    // Check if admin is logged in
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

    fetchDashboardData();
  }, [router]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      // Helper function to fetch with delay to avoid rate limiting
      const fetchWithDelay = (url: string, delay: number) => 
        new Promise<Response>((resolve, reject) => 
          setTimeout(() => 
            fetch(url, { 
              headers: { 'Authorization': `Bearer ${adminToken}` } 
            }).then(resolve).catch(reject), 
            delay
          )
        );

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
              
              // Handle permission errors gracefully
              if (response.status === 403 || errorMessage.includes('permission') || errorMessage.includes('Access denied')) {
                console.warn('Permission error:', errorMessage);
                // Return empty data instead of throwing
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
              
              // Handle rate limiting
              if (response.status === 429) {
                console.warn('Rate limit exceeded (429):', errorMessage);
                return { data: { users: [] }, success: false, message: 'Too many requests, please try again later.' };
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

      // Fetch all users with different roles - with delays to avoid rate limiting
      // Increased delays to prevent 429 errors
      const usersRes = await fetchWithDelay(`${backendUrl}/api/users?role=user`, 0);
      const coachesRes = await fetchWithDelay(`${backendUrl}/api/users?role=coach`, 1000);
      const storesRes = await fetchWithDelay(`${backendUrl}/api/users?role=seller`, 2000);
      const deliveryRes = await fetchWithDelay(`${backendUrl}/api/users?role=delivery`, 3000);

      // Parse responses with error handling
      let usersData, coachesData, storesData, deliveryData;
      
      try {
        usersData = await parseResponse(usersRes);
        if (!usersData.success && usersData.data) {
          usersData = usersData;
        }
      } catch (err: any) {
        console.error('Error parsing users data:', err);
        usersData = { data: { users: [] }, success: false };
      }

      try {
        coachesData = await parseResponse(coachesRes);
        if (!coachesData.success && coachesData.data) {
          coachesData = coachesData;
        }
      } catch (err: any) {
        console.error('Error parsing coaches data:', err);
        coachesData = { data: { users: [] }, success: false };
      }

      try {
        storesData = await parseResponse(storesRes);
        if (!storesData.success && storesData.data) {
          storesData = storesData;
        }
      } catch (err: any) {
        console.error('Error parsing stores data:', err);
        storesData = { data: { users: [] }, success: false };
      }

      try {
        deliveryData = await parseResponse(deliveryRes);
        if (!deliveryData.success && deliveryData.data) {
          deliveryData = deliveryData;
        }
      } catch (err: any) {
        console.error('Error parsing delivery data:', err);
        deliveryData = { data: { users: [] }, success: false };
      }
      
      // Check for permission errors
      const hasPermissionError = 
        (usersData.message && usersData.message.includes('permission')) ||
        (coachesData.message && coachesData.message.includes('permission')) ||
        (storesData.message && storesData.message.includes('permission')) ||
        (deliveryData.message && deliveryData.message.includes('permission'));
      
      if (hasPermissionError) {
        setError('You do not have permission to view user data. Please contact your administrator.');
      }

      // Helper function to safely get users array
      const getUsersArray = (data: any): any[] => {
        if (!data) return [];
        if (Array.isArray(data)) return data;
        if (data.users && Array.isArray(data.users)) return data.users;
        if (data.data && Array.isArray(data.data)) return data.data;
        if (data.data?.users && Array.isArray(data.data.users)) return data.data.users;
        return [];
      };

      // Calculate stats
      const usersArray = getUsersArray(usersData.data || usersData);
      const coachesArray = getUsersArray(coachesData.data || coachesData);
      const storesArray = getUsersArray(storesData.data || storesData);
      const deliveryArray = getUsersArray(deliveryData.data || deliveryData);

      const totalUsers = usersArray.length;
      const totalCoaches = coachesArray.length;
      const totalStores = storesArray.length;
      const totalDelivery = deliveryArray.length;

      // Count pending approvals
      const pendingCoaches = coachesArray.filter((u: any) => u.status === 'pending').length;
      const pendingStores = storesArray.filter((u: any) => u.status === 'pending').length;
      const pendingDelivery = deliveryArray.filter((u: any) => u.status === 'pending').length;

      // Get today's date
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      // Count today's registrations
      const todayUsers = usersArray.filter((u: any) => {
        if (!u.createdAt) return false;
        const created = new Date(u.createdAt);
        return created >= today;
      }).length;

      // Generate recent activity from recent users
      const allUsers = [
        ...usersArray,
        ...coachesArray,
        ...storesArray,
        ...deliveryArray,
      ].sort((a: any, b: any) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      }).slice(0, 10);

      const activity: RecentActivity[] = allUsers.map((user: any) => {
        const roleLabels: any = {
          user: 'Player',
          coach: 'Coach',
          seller: 'Store',
          delivery: 'Delivery Partner'
        };
        const activityTypes: any = {
          user: 'New Player Registration',
          coach: 'New Coach Registration',
          seller: 'New Store Registration',
          delivery: 'New Delivery Registration'
        };
        const timeAgo = getTimeAgo(new Date(user.createdAt));
        
        return {
          _id: user._id || user.id,
          activity: activityTypes[user.role] || 'New Registration',
          user: user.name || 'Unknown',
          time: timeAgo,
          status: user.status === 'pending' ? 'Pending' : user.status === 'active' ? 'Approved' : user.status,
          type: user.role
        };
      });

      setStats({
        totalUsers,
        totalCoaches,
        totalStores,
        totalDelivery,
        pendingCoaches,
        pendingStores,
        pendingDelivery,
        totalRevenue: 0, // Will be calculated from orders if available
        todayUsers,
        todayBookings: 0, // Can be fetched from bookings API
        todayOrders: 0, // Can be fetched from orders API
        todayDeliveries: 0, // Can be fetched from deliveries API
      });

      setRecentActivity(activity);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('admin');
    }
    router.push('/admin/login');
  };

  const formatNumber = (num: number): string => {
    if (num >= 10000000) return `${(num / 10000000).toFixed(2)} Cr`;
    if (num >= 100000) return `${(num / 100000).toFixed(2)} L`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const totalPending = stats.pendingCoaches + stats.pendingStores + stats.pendingDelivery;

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Overview — PlayIndia Admin</title>
        <meta name="description" content="Operator overview for the PlayIndia control room" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        {/* Page header */}
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ overview · {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">
              Control room.
            </h1>
            <p className="mt-3 text-floodlight/70 text-base">A live look at the network. Pending approvals get top billing.</p>
          </div>
          <button
            onClick={fetchDashboardData}
            disabled={loading}
            className="btn-ghost !py-2.5 !px-4 text-xs disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />
            </svg>
            Refresh
          </button>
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
            <button onClick={fetchDashboardData} className="link-athletic text-saffron flex-shrink-0">
              Retry →
            </button>
          </div>
        )}

        {loading ? (
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Polling the network…</p>
          </div>
        ) : (
          <>
            {/* Scoreboard */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
              <StatCell index="S01" label="Players" value={formatNumber(stats.totalUsers)} sub={`+${stats.todayUsers} today`} tone="lime" />
              <StatCell index="S02" label="Coaches" value={formatNumber(stats.totalCoaches)} sub={`${stats.pendingCoaches} in queue`} tone={stats.pendingCoaches > 0 ? 'saffron' : 'lime'} />
              <StatCell index="S03" label="Stores" value={formatNumber(stats.totalStores)} sub={`${stats.pendingStores} in queue`} tone={stats.pendingStores > 0 ? 'saffron' : 'lime'} />
              <StatCell index="S04" label="Delivery" value={formatNumber(stats.totalDelivery)} sub={`${stats.pendingDelivery} in queue`} tone={stats.pendingDelivery > 0 ? 'saffron' : 'lime'} />
            </div>

            <div className="grid lg:grid-cols-3 gap-5 mb-10">
              {/* Daily activity */}
              <div className="lg:col-span-2 card p-6 lg:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ today</div>
                    <h3 className="mt-1 font-display text-floodlight text-2xl">Daily activity</h3>
                  </div>
                </div>
                <div className="space-y-5">
                  <MeterRow label="New users" value={stats.todayUsers} max={100} tone="lime" />
                  <MeterRow label="Bookings" value={stats.todayBookings} max={100} tone="lime" />
                  <MeterRow label="Orders" value={stats.todayOrders} max={100} tone="saffron" />
                  <MeterRow label="Deliveries" value={stats.todayDeliveries} max={100} tone="saffron" />
                </div>
              </div>

              {/* Pending queue */}
              <div className="card p-6 lg:p-8 relative overflow-hidden">
                {totalPending > 0 && (
                  <div className="absolute top-4 right-4 chip" style={{ borderColor: 'var(--color-saffron)', background: 'rgba(255,107,53,0.08)' }}>
                    <span className="chip-dot" style={{ background: 'var(--color-saffron)', boxShadow: '0 0 10px var(--color-saffron)' }} />
                    {totalPending} waiting
                  </div>
                )}
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ queue</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl">Approvals</h3>

                <div className="mt-6 space-y-3">
                  {[
                    { label: 'Coaches', count: stats.pendingCoaches },
                    { label: 'Stores', count: stats.pendingStores },
                    { label: 'Delivery', count: stats.pendingDelivery },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-2.5 border-b border-line last:border-0">
                      <span className="text-floodlight">{row.label}</span>
                      <span className={`font-display tnum text-xl ${row.count > 0 ? 'text-saffron' : 'text-muted'}`}>
                        {String(row.count).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>

                <Link href="/admin/approvals" className="mt-5 inline-flex link-athletic text-saffron">
                  Open queue →
                </Link>
              </div>
            </div>

            {/* Quick actions */}
            <div className="mb-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ quick actions</div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {[
                  { href: '/admin/approvals', label: 'Approvals', icon: 'M9 11 12 14 22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11' },
                  { href: '/admin/users', label: 'Users', icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
                  { href: '/admin/shop', label: 'Shop', icon: 'M5 9h22l-2 16H7L5 9ZM11 9V6a5 5 0 0 1 10 0v3' },
                  { href: '/admin/cms', label: 'CMS', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6ZM14 2v6h6M8 13h8M8 17h8' },
                  { href: '/admin/analytics', label: 'Analytics', icon: 'M5 26V8M5 26h22M9 22l5-6 4 4 8-10' },
                ].map((a) => (
                  <Link key={a.href} href={a.href} className="card p-5 group">
                    <svg viewBox="0 0 32 32" className="w-6 h-6 text-saffron group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d={a.icon} />
                    </svg>
                    <div className="mt-3 font-display text-floodlight text-base">{a.label}</div>
                    <div className="mt-1 font-mono text-[10px] text-muted uppercase tracking-[0.18em]">Open →</div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent feed */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ live feed</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Last 10 events</h2>
                </div>
              </div>
              <div className="card overflow-hidden">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {['Event', 'Operator', 'Time', 'Status', ''].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentActivity.length > 0 ? recentActivity.map((a) => (
                      <tr key={a._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 text-sm text-floodlight">{a.activity}</td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{a.user}</td>
                        <td className="px-5 py-3.5 text-xs font-mono text-muted">{a.time}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            a.status === 'Pending' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            a.status === 'Approved' || a.status === 'active' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            a.status === 'rejected' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            'border-line text-floodlight'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {a.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          {a.status === 'Pending' && (
                            <Link href={`/admin/approvals?type=${a.type}`} className="link-athletic text-saffron">
                              Review →
                            </Link>
                          )}
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="px-5 py-12 text-center">
                          <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No events yet</div>
                          <div className="mt-2 text-floodlight/60 text-sm">Activity will appear here as it happens</div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const StatCell: React.FC<{ index: string; label: string; value: string; sub: string; tone: 'lime' | 'saffron' }> = ({
  index, label, value, sub, tone
}) => (
  <div className="relative bg-base p-6 lg:p-7 group hover:bg-surface/30 transition-colors">
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
      {index} · {sub}
    </div>
    <div className={`mt-4 font-display tnum text-4xl lg:text-6xl leading-none ${tone === 'saffron' ? 'text-saffron' : 'text-floodlight'}`}>
      {value}
    </div>
    <div className="mt-3 text-floodlight/75 text-sm">{label}</div>
    <div className={`mt-5 h-px bg-line transition-colors ${tone === 'saffron' ? 'group-hover:bg-saffron' : 'group-hover:bg-saffron'}`} />
  </div>
);

const MeterRow: React.FC<{ label: string; value: number; max: number; tone: 'lime' | 'saffron' }> = ({ label, value, max, tone }) => (
  <div>
    <div className="flex items-baseline justify-between mb-2">
      <span className="text-sm text-floodlight">{label}</span>
      <span className="font-display tnum text-xl text-floodlight">{value}</span>
    </div>
    <div className="h-1.5 bg-line rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{
          width: `${Math.min((value / max) * 100, 100)}%`,
          background: tone === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)',
        }}
      />
    </div>
  </div>
);

export default AdminDashboard;
