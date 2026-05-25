import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

interface User {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  role: string;
  status: string;
  createdAt: string;
}

const AdminUsers = () => {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeCoaches: 0,
    activeStores: 0,
    activeDelivery: 0,
  });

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

    fetchAllUsers();
  }, [router]);

  useEffect(() => {
    filterUsers();
  }, [users, roleFilter, statusFilter, searchTerm]);

  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      setError(null);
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

      // Fetch all users
      const response = await fetch(`${backendUrl}/api/users?limit=1000`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });

      const data = await parseResponse(response);
      const allUsers = data.data?.users || data.data || data.users || [];

      setUsers(allUsers);

      // Calculate stats
      setStats({
        totalUsers: allUsers.length,
        activeCoaches: allUsers.filter((u: User) => u.role === 'coach' && u.status === 'active').length,
        activeStores: allUsers.filter((u: User) => u.role === 'seller' && u.status === 'active').length,
        activeDelivery: allUsers.filter((u: User) => u.role === 'delivery' && u.status === 'active').length,
      });

      setError(null);
    } catch (err: any) {
      console.error('Error fetching users:', err);
      setError(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = [...users];

    if (roleFilter !== 'all') {
      filtered = filtered.filter(u => u.role === roleFilter);
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(u => u.status === statusFilter);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(u =>
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        u.mobile.includes(term)
      );
    }

    setFilteredUsers(filtered);
  };

  const updateUserStatus = async (userId: string, status: string) => {
    try {
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update user status');
      }

      await fetchAllUsers();
      alert(`User status updated to ${status} successfully!`);
    } catch (err: any) {
      console.error('Error updating user status:', err);
      alert(err.message || 'Failed to update user status');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getRoleLabel = (role: string) => {
    const labels: any = {
      user: 'Player',
      coach: 'Coach',
      seller: 'Store',
      delivery: 'Delivery',
      admin: 'Admin'
    };
    return labels[role] || role;
  };

  const getRoleColor = (role: string) => {
    const colors: any = {
      user: 'bg-blue-100 text-blue-900 border-blue-300',
      coach: 'bg-green-100 text-green-900 border-green-300',
      seller: 'bg-orange-100 text-orange-900 border-orange-300',
      delivery: 'bg-purple-100 text-purple-900 border-purple-300',
      admin: 'bg-red-100 text-red-900 border-red-300'
    };
    return colors[role] || 'bg-gray-100 text-gray-900 border-gray-300';
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      active: 'bg-green-100 text-green-900 border-green-300',
      pending: 'bg-yellow-100 text-yellow-900 border-yellow-300',
      rejected: 'bg-red-100 text-red-900 border-red-300',
      inactive: 'bg-gray-100 text-gray-900 border-gray-300',
      suspended: 'bg-red-100 text-red-900 border-red-300'
    };
    return colors[status] || 'bg-gray-100 text-gray-900 border-gray-300';
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Users — PlayIndia Admin</title>
        <meta name="description" content="Admin panel for managing platform users" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        {/* Page header */}
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ users · operator view</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">User registry.</h1>
            <p className="mt-3 text-floodlight/70 text-base">Manage every player, coach, store and delivery account on the network.</p>
          </div>
          <button
            onClick={fetchAllUsers}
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
            <button onClick={fetchAllUsers} className="link-athletic text-saffron flex-shrink-0">
              Retry →
            </button>
          </div>
        )}

        {/* Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S01 · all roles</div>
            <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{stats.totalUsers}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Total users</div>
          </div>
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S02 · coaches</div>
            <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{stats.activeCoaches}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Active coaches</div>
          </div>
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S03 · stores</div>
            <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{stats.activeStores}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Active stores</div>
          </div>
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S04 · delivery</div>
            <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{stats.activeDelivery}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Active delivery</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ filters</div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Search</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Name, email or mobile"
                className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Role</label>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
              >
                <option value="all">All roles</option>
                <option value="user">Player</option>
                <option value="coach">Coach</option>
                <option value="seller">Store</option>
                <option value="delivery">Delivery</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
              >
                <option value="all">All status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchAllUsers}
                className="btn-lime w-full justify-center"
              >
                Refresh
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading registry…</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="border-b border-line px-5 py-4 flex justify-between items-center">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ roster</div>
                <h3 className="mt-1 font-display text-floodlight text-xl">User list <span className="text-saffron tnum">({filteredUsers.length})</span></h3>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-line">
                    {['User', 'Role', 'Status', 'Joined', 'Actions'].map((h) => (
                      <th key={h} scope="col" className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                      <tr key={user._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0 h-10 w-10 bg-surface-2 border border-line rounded-full flex items-center justify-center">
                              <span className="text-saffron font-display text-base">{user.name.charAt(0).toUpperCase()}</span>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-floodlight">{user.name}</div>
                              <div className="text-xs text-muted font-mono">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border border-line text-floodlight bg-surface-2/50">
                            {getRoleLabel(user.role)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            user.status === 'active' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            user.status === 'pending' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            user.status === 'rejected' || user.status === 'suspended' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            'border-line text-muted'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-muted">
                          {formatDate(user.createdAt)}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-sm">
                          <select
                            value={user.status}
                            onChange={(e) => updateUserStatus(user._id, e.target.value)}
                            className="text-xs font-mono uppercase tracking-wider bg-base border border-line text-floodlight px-3 py-2 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                          >
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="suspended">Suspended</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-5 py-12 text-center">
                        <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No users found</div>
                        <div className="mt-2 text-floodlight/60 text-sm">Try widening the filters</div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
