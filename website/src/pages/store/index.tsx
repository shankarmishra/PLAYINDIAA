import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ApiService } from '../../utils/api';
import StoreLayout from '../../components/StoreLayout';
import StoreErrorDisplay from '../../components/StoreErrorDisplay';

interface StoreData {
  store: any;
  stats: {
    totalProducts: number;
    todayOrders: number;
    monthlyRevenue: number;
    pendingOrders: number;
    totalOrders: number;
    completedOrders: number;
  };
  sections: {
    recentOrders: any[];
    topProducts: any[];
  };
}

const StoreDashboard = () => {
  const router = useRouter();
  const [dashboardData, setDashboardData] = useState<StoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const hasFetchedRef = React.useRef(false);

  const fetchData = React.useCallback(async () => {
    let userData: any = null; // Declare outside try block for use in catch
    try {
      setLoading(true);
      setError(null);
      
      // Check if user is logged in
      const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
      if (!token) {
        router.push('/login');
        return;
      }

      // Get user info with timeout
      try {
        const userResponse: any = await Promise.race([
          ApiService.auth.me(),
          new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Request timeout')), 15000)
          )
        ]) as any;

        if (!userResponse?.data?.success) {
          throw new Error('Failed to get user information');
        }

        userData = userResponse.data.user;
        setUser(userData);

        // Check if user is a seller/store
        if (userData.role !== 'seller' && userData.role !== 'store') {
          setError('You are not authorized to access store pages. Please login as a store owner.');
          setLoading(false);
          setTimeout(() => router.push('/login'), 3000);
          return;
        }

        // Check if account is approved
        if (userData.status !== 'active') {
          setError('Your store account is pending approval. Please wait for admin approval.');
          setLoading(false);
          // Don't redirect - show dashboard with message instead
          setDashboardData({
            store: userData.roleData || {},
            stats: {
              totalProducts: 0,
              todayOrders: 0,
              monthlyRevenue: 0,
              pendingOrders: 0,
              totalOrders: 0,
              completedOrders: 0
            },
            sections: {
              recentOrders: [],
              topProducts: []
            }
          });
          return;
        }
      } catch (userErr: any) {
        console.error('Error fetching user:', userErr);
        if (userErr.response?.status === 401) {
          localStorage.removeItem('userToken');
          localStorage.removeItem('user');
          router.push('/login');
          return;
        }
        setError('Failed to load user information. Please try again.');
        setLoading(false);
        return;
      }

      // Fetch store dashboard data with timeout
      try {
        let storeResponse: any;
        try {
          storeResponse = await Promise.race([
            ApiService.stores.getDashboard(),
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error('Dashboard request timeout')), 15000)
            )
          ]) as any;
        } catch (apiErr: any) {
          // Check if it's a network error (server not running, connection refused, etc.)
          const isNetworkError = apiErr.isNetworkError || 
                                apiErr.code === 'ECONNREFUSED' || 
                                apiErr.code === 'ENOTFOUND' ||
                                apiErr.message?.includes('Network Error') ||
                                apiErr.message?.includes('Failed to fetch') ||
                                apiErr.message?.includes('fetch failed');
          
          if (isNetworkError) {
            // Server might not be running - show dashboard with default data
            setDashboardData({
              store: userData.roleData || {},
              stats: {
                totalProducts: 0,
                todayOrders: 0,
                monthlyRevenue: 0,
                pendingOrders: 0,
                totalOrders: 0,
                completedOrders: 0
              },
              sections: {
                recentOrders: [],
                topProducts: []
              }
            });
            setLoading(false);
            setError('Unable to connect to server. Please ensure the backend server is running.');
            return; // Exit early with default data
          }
          
          // Check if it's a 500 error (server error)
          if (apiErr.response?.status === 500) {
            // Don't log if suppressed
            if (!apiErr.suppressLog) {
              console.error('Dashboard API returned 500 error:', apiErr.response?.data);
            }
            // Use default data
            setDashboardData({
              store: userData.roleData || {},
              stats: {
                totalProducts: 0,
                todayOrders: 0,
                monthlyRevenue: 0,
                pendingOrders: 0,
                totalOrders: 0,
                completedOrders: 0
              },
              sections: {
                recentOrders: [],
                topProducts: []
              }
            });
            setLoading(false);
            return; // Exit early with default data
          }
          
          // Check if it's a 404 error
          const errorMessage = apiErr.response?.data?.message || apiErr.message || '';
          const isNotFound = apiErr.response?.status === 404 || apiErr.isNotFound;
          
          // If dashboard endpoint returns 404, it might be because:
          // 1. Route not deployed yet (endpoint doesn't exist)
          // 2. Store profile doesn't exist
          // So we'll try profile API as fallback instead of redirecting immediately
          if (isNotFound) {
            // Silently handle 404 - don't log, just fall through to profile API
            // This handles the case where dashboard route isn't deployed yet
          } else {
            throw apiErr; // Re-throw if not a 404 or 500
          }
        }

        // Check if response is successful
        if (storeResponse?.data?.success) {
          const data = storeResponse.data.data;
          setDashboardData({
            store: data.store || userData.roleData || {},
            stats: {
              totalProducts: data.stats?.totalProducts || 0,
              todayOrders: data.stats?.todayOrders || 0,
              monthlyRevenue: data.stats?.totalRevenue || data.stats?.monthlyRevenue || 0,
              pendingOrders: data.stats?.pendingOrders || 0,
              totalOrders: data.stats?.totalOrders || 0,
              completedOrders: data.stats?.completedOrders || 0
            },
            sections: {
              recentOrders: data.sections?.recentOrders || [],
              topProducts: data.sections?.topSellingProducts || []
            }
          });
          setLoading(false);
          return; // Success, exit early
        } else {
          // If response exists but success is false, check status
          // For 404, silently handle - don't throw, let it fall through to profile API
          if (storeResponse?.status === 404 || storeResponse?.response?.status === 404) {
            // Silently handle 404 - don't throw, let it fall through to profile API
            // This prevents error logging
          } else {
            // Only throw for non-404 errors
            throw new Error(storeResponse?.data?.message || 'Dashboard API returned unsuccessful response');
          }
        }
      } catch (err: any) {
        // Completely suppress error logging for 404s and suppressed errors
        // Check multiple ways the 404 might be represented
        const is404 = err.response?.status === 404 || 
                      err.status === 404 ||
                      err.suppressLog || 
                      err.isNotFound;
        
        // Also suppress logging for "unsuccessful response" errors without status (likely 404)
        const isUnsuccessfulResponse = err.message?.includes('unsuccessful response') && 
                                       !err.response?.status &&
                                       !err.response;
        
        // Only log unexpected errors (not 404s, not suppressed, not "unsuccessful response" without status)
        if (!is404 && !isUnsuccessfulResponse && err.response?.status !== 404 && !err.suppressLog && !err.isNotFound) {
          // Only log if it's a real error with a status code
          if (err.response?.status) {
            console.error('Dashboard API failed:', {
              status: err.response?.status,
              message: err.message,
              data: err.response?.data
            });
          }
        }
        // For 404s and "unsuccessful response" errors, silently continue to profile API fallback
        
        // If dashboard API fails or returns 404, try profile API as fallback
        // This handles the case where dashboard route isn't deployed yet
        try {
          const profileResponse: any = await Promise.race([
            ApiService.stores.getProfile(),
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error('Profile request timeout')), 10000)
            )
          ]) as any;

          if (profileResponse?.data?.success) {
            // Profile exists, show dashboard with basic data
            setDashboardData({
              store: profileResponse.data.data || userData.roleData || {},
              stats: {
                totalProducts: 0,
                todayOrders: 0,
                monthlyRevenue: 0,
                pendingOrders: 0,
                totalOrders: 0,
                completedOrders: 0
              },
              sections: {
                recentOrders: [],
                topProducts: []
              }
            });
            setLoading(false);
            return; // Success, exit early
          } else {
            // Check if profile response indicates not found
            const isProfileNotFound = profileResponse?.data?.message?.includes('not found') ||
                                      profileResponse?.data?.message?.includes('Store profile not found');
            
            if (isProfileNotFound) {
              // Profile not found - show dashboard with empty data instead of redirecting
              setDashboardData({
                store: userData.roleData || {},
                stats: {
                  totalProducts: 0,
                  todayOrders: 0,
                  monthlyRevenue: 0,
                  pendingOrders: 0,
                  totalOrders: 0,
                  completedOrders: 0
                },
                sections: {
                  recentOrders: [],
                  topProducts: []
                }
              });
              setLoading(false);
              // Don't set error - show dashboard with warning banner instead
              return;
            }
            throw new Error('Profile API returned unsuccessful response');
          }
        } catch (profileErr: any) {
          // Check if error should be suppressed
          if (!profileErr.suppressLog && !profileErr.isNotFound && profileErr.message !== 'Profile request timeout') {
            console.error('Error loading profile:', profileErr);
          }
          
          // Check if profile API also returns 404 (store doesn't exist)
          const profileErrorMessage = profileErr.response?.data?.message || profileErr.message || '';
          const isProfileNotFound = profileErr.isNotFound || 
                                    profileErr.response?.status === 404 || 
                                    profileErrorMessage.toLowerCase().includes('not found') ||
                                    profileErrorMessage.toLowerCase().includes('store profile not found') ||
                                    profileErrorMessage.toLowerCase().includes('store profile not found for current user');
          
          if (isProfileNotFound) {
            // Both dashboard and profile returned 404 - store doesn't exist
            // Instead of redirecting immediately, show dashboard with empty data
            // User can still navigate and see the interface
            profileErr.isHandled = true;
            setDashboardData({
              store: userData.roleData || {},
              stats: {
                totalProducts: 0,
                todayOrders: 0,
                monthlyRevenue: 0,
                pendingOrders: 0,
                totalOrders: 0,
                completedOrders: 0
              },
              sections: {
                recentOrders: [],
                topProducts: []
              }
            });
            setLoading(false);
            // Don't set error - show dashboard with warning banner instead
            // This allows user to see the dashboard and navigate
            return; // Exit early
          }
          
          // For other errors (network, timeout, etc.), show dashboard with default data
          // This allows user to see the page even if some APIs fail
          setDashboardData({
            store: userData.roleData || {},
            stats: {
              totalProducts: 0,
              todayOrders: 0,
              monthlyRevenue: 0,
              pendingOrders: 0,
              totalOrders: 0,
              completedOrders: 0
            },
            sections: {
              recentOrders: [],
              topProducts: []
            }
          });
          setLoading(false);
        }
      } // Close catch at line 186
      } catch (outerErr: any) {
        // Check if error should be suppressed (404s, network errors, etc.)
        const shouldSuppress = outerErr.suppressLog || 
                              outerErr.isNotFound || 
                              outerErr.isNetworkError ||
                              outerErr.code === 'ECONNREFUSED' ||
                              outerErr.code === 'ENOTFOUND';
        
        // Only log unexpected errors that shouldn't be suppressed
        if (!shouldSuppress) {
          console.error('Unexpected error in fetchData:', outerErr);
        }
        
        // Check if it's a network error (server not running, connection refused, etc.)
        const isNetworkError = outerErr.isNetworkError || 
                              outerErr.code === 'ECONNREFUSED' || 
                              outerErr.code === 'ENOTFOUND' ||
                              outerErr.message?.includes('Network Error') ||
                              outerErr.message?.includes('Failed to fetch') ||
                              outerErr.message?.includes('fetch failed');
        
        if (isNetworkError) {
          setDashboardData({
            store: userData?.roleData || {},
            stats: {
              totalProducts: 0,
              todayOrders: 0,
              monthlyRevenue: 0,
              pendingOrders: 0,
              totalOrders: 0,
              completedOrders: 0
            },
            sections: {
              recentOrders: [],
              topProducts: []
            }
          });
          setError('Unable to connect to server. Please ensure the backend server is running.');
          setLoading(false);
          return;
        }
        
        // Check if it's a 401 error (unauthorized)
        if (outerErr.response?.status === 401 || outerErr.message?.includes('401')) {
          localStorage.removeItem('userToken');
          localStorage.removeItem('user');
          setLoading(false);
          router.push('/login');
          return;
        }
        
        // Check if it's a timeout error
        if (outerErr.message?.includes('timeout')) {
          setError('Request timed out. Please check your connection and try again.');
          setLoading(false);
          return;
        }
        
        // For other errors, show dashboard with default data
        setDashboardData({
          store: userData?.roleData || {},
          stats: {
            totalProducts: 0,
            todayOrders: 0,
            monthlyRevenue: 0,
            pendingOrders: 0,
            totalOrders: 0,
            completedOrders: 0
          },
          sections: {
            recentOrders: [],
            topProducts: []
          }
        });
        // Only show error message if it's not a suppressed error
        if (!shouldSuppress) {
          setError(outerErr.message || 'Failed to load dashboard data. Please try again later.');
        }
        setLoading(false);
      } finally {
        // Always set loading to false
        setLoading(false);
      }
  }, [router]);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchData();
    }
  }, [fetchData]);

  // Don't auto-redirect - let user see the dashboard and decide when to register
  // User can manually navigate to register if needed via the UI

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (loading) {
    return (
      <StoreLayout title="Store Dashboard - TeamUp India" description="Manage your sports store on TeamUp India">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Spinning up your shop…</p>
          </div>
        </div>
      </StoreLayout>
    );
  }

  // Only show error display for critical errors, not for missing profile
  // Missing profile should show dashboard with warning banner
  const isCriticalError = error && !error.includes('Store profile not found') && !error.includes('store registration');
  
  if (isCriticalError) {
    return (
      <StoreLayout title="Store Dashboard - TeamUp India" description="Manage your sports store on TeamUp India">
        <StoreErrorDisplay 
          error={error} 
          onRetry={() => {
            setError(null);
            hasFetchedRef.current = false;
            setLoading(true);
            fetchData();
          }}
        />
      </StoreLayout>
    );
  }

  const stats = dashboardData?.stats || {
    totalProducts: 0,
    todayOrders: 0,
    monthlyRevenue: 0,
    pendingOrders: 0,
    totalOrders: 0,
    completedOrders: 0
  };

  const recentOrders = dashboardData?.sections?.recentOrders || [];
  const topProducts = dashboardData?.sections?.topProducts || [];
  const storeInfo = dashboardData?.store || user?.roleData || {};

  // Check if store profile exists
  const hasStoreProfile = storeInfo && storeInfo.storeName;
  const profileNotFound = !hasStoreProfile && !loading && dashboardData;

  return (
    <StoreLayout title="Store Dashboard - TeamUp India" description="Manage your sports store on TeamUp India">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {/* Warning banner if profile not found */}
        {profileNotFound && (
          <div role="alert" className="mb-8 flex gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-5 py-4 text-sm text-floodlight">
            <svg viewBox="0 0 20 20" className="w-5 h-5 mt-0.5 flex-shrink-0 text-saffron" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="font-display uppercase text-xs tracking-wider text-saffron mb-1">Store profile missing</p>
              <p className="text-floodlight/85">Complete your store registration to unlock the full dashboard.</p>
            </div>
            <Link href="/store/register" className="link-athletic text-saffron flex-shrink-0">
              Complete →
            </Link>
          </div>
        )}

        {/* Other errors as inline banner */}
        {error && !profileNotFound && (
          <div role="alert" className="mb-8 flex gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-5 py-4 text-sm text-floodlight">
            <svg viewBox="0 0 20 20" className="w-5 h-5 mt-0.5 flex-shrink-0 text-saffron" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM10 6v5M10 14v.01" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="font-display uppercase text-xs tracking-wider text-saffron mb-1">Network notice</p>
              <p className="text-floodlight/85">{error}</p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">
            / store · dashboard
          </div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">
            Welcome back, {user?.name?.split(' ')[0] || 'Owner'}.
          </h1>
          <p className="mt-3 text-floodlight/70 max-w-2xl">
            A live look at your shop — orders, inventory, and the cash moving through the gates.
          </p>
          {storeInfo.storeName && (
            <div className="mt-4 inline-flex items-center gap-2 chip" style={{ borderColor: 'rgba(255,107,53,0.4)', background: 'rgba(255,107,53,0.08)' }}>
              <span className="chip-dot" style={{ background: 'var(--color-saffron)', boxShadow: '0 0 10px var(--color-saffron)' }} />
              {storeInfo.storeName}
            </div>
          )}
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
          {[
            { idx: 'S01', label: 'Listed products', sub: 'Catalog', value: stats.totalProducts.toString(), tone: 'floodlight' },
            { idx: 'S02', label: "Today's orders", sub: 'New', value: stats.todayOrders.toString(), tone: 'saffron' },
            { idx: 'S03', label: 'Monthly revenue', sub: 'This month', value: `₹${stats.monthlyRevenue.toLocaleString()}`, tone: 'floodlight' },
            { idx: 'S04', label: 'Pending orders', sub: 'Awaiting', value: stats.pendingOrders.toString(), tone: stats.pendingOrders > 0 ? 'saffron' : 'floodlight' },
          ].map((s) => (
            <div key={s.idx} className="relative bg-base p-6 lg:p-7 group hover:bg-surface/30 transition-colors">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                {s.idx} · {s.sub}
              </div>
              <div className={`mt-4 font-display tnum text-4xl lg:text-5xl leading-none ${s.tone === 'saffron' ? 'text-saffron' : 'text-floodlight'}`}>
                {s.value}
              </div>
              <div className="mt-3 text-floodlight/75 text-sm">{s.label}</div>
              <div className={`mt-5 h-px bg-line transition-colors ${s.tone === 'saffron' ? 'group-hover:bg-saffron' : 'group-hover:bg-lime'}`} />
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ quick actions</div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { href: '/store/products/add', label: 'Add product', icon: 'M12 5v14M5 12h14' },
              { href: '/store/orders', label: 'Orders', icon: 'M3 7h18l-2 13H5L3 7ZM8 7V5a4 4 0 0 1 8 0v2' },
              { href: '/store/inventory', label: 'Inventory', icon: 'M3 7l9-4 9 4-9 4-9-4ZM3 12l9 4 9-4M3 17l9 4 9-4' },
              { href: '/store/analytics', label: 'Analytics', icon: 'M3 20V4M3 20h18M7 16l4-6 4 4 6-8' },
              { href: '/store/profile', label: 'Profile', icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z' },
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

        {/* Recent orders */}
        <div className="mb-10">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ live orders</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl">Recent orders</h2>
            </div>
            <Link href="/store/orders" className="link-athletic text-saffron">View all →</Link>
          </div>

          <div className="card overflow-hidden">
            {recentOrders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {['Order', 'Customer', 'Date', 'Amount', 'Status', ''].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.slice(0, 5).map((order: any) => (
                      <tr key={order._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 text-sm font-mono text-floodlight">#{order.orderId || order._id?.slice(-6)}</td>
                        <td className="px-5 py-3.5 text-sm text-floodlight">{order.userId?.name || 'Unknown customer'}</td>
                        <td className="px-5 py-3.5 text-xs font-mono text-muted">
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                        </td>
                        <td className="px-5 py-3.5 text-sm font-display tnum text-floodlight">₹{order.totalAmount?.toLocaleString() || '0'}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            order.status === 'delivered' ? 'border-lime/40 text-lime bg-lime/10' :
                            order.status === 'processing' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            order.status === 'shipped' ? 'border-lime/40 text-lime bg-lime/10' :
                            'border-line text-floodlight bg-surface-2/40'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {order.status || 'Pending'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link href="/store/orders" className="link-athletic text-saffron">Open →</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-5 py-14 text-center">
                <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No orders yet</div>
                <div className="mt-2 text-floodlight/60 text-sm">List products and the orders will roll in.</div>
                <Link href="/store/products/add" className="mt-5 inline-flex link-athletic text-saffron">
                  Add product →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Top selling products */}
        <div>
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ top sellers</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl">Top selling products</h2>
            </div>
            <Link href="/store/products" className="link-athletic text-saffron">View all →</Link>
          </div>

          {topProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {topProducts.slice(0, 3).map((product: any) => (
                <div key={product._id} className="card p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ best seller</div>
                  <h3 className="mt-2 font-display text-floodlight text-xl">{product.name || 'Product'}</h3>
                  <p className="mt-1 text-sm text-floodlight/70">{product.brand || 'No brand'}</p>
                  <div className="mt-5 flex items-baseline justify-between">
                    <span className="font-display tnum text-saffron text-2xl">₹{product.price?.toLocaleString() || '0'}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {product.soldCount || 0} sold
                    </span>
                  </div>
                  <Link href={`/store/products/edit/${product._id}`} className="mt-5 inline-flex link-athletic text-saffron">
                    Edit →
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="card p-10 text-center">
              <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No products yet</div>
              <p className="mt-2 text-floodlight/60 text-sm">Add your first product to start selling.</p>
              <Link href="/store/products/add" className="mt-5 inline-flex link-athletic text-saffron">
                Add product →
              </Link>
            </div>
          )}
        </div>
      </div>
    </StoreLayout>
  );
};

export default StoreDashboard;
