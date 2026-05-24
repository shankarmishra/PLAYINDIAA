import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

interface Booking {
  _id: string;
  userId: any;
  coachId: any;
  schedule: {
    date: string;
    time: string;
  };
  status: string;
  totalAmount: number;
  createdAt: string;
}

const AdminBookings = () => {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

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

    fetchBookings();
  }, [router]);

  useEffect(() => {
    filterBookings();
  }, [bookings, statusFilter, searchTerm]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      // TODO: Replace with actual admin bookings endpoint
      const response = await fetch(`${backendUrl}/api/bookings`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });

      const data = await response.json();
      setBookings(data.data || data.bookings || []);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching bookings:', err);
      setError(err.message || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const filterBookings = () => {
    let filtered = [...bookings];

    if (statusFilter !== 'all') {
      filtered = filtered.filter(b => b.status === statusFilter);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(b =>
        b.userId?.name?.toLowerCase().includes(term) ||
        b.coachId?.name?.toLowerCase().includes(term) ||
        b._id.includes(term)
      );
    }

    setFilteredBookings(filtered);
  };

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/bookings/${bookingId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update booking status');
      }

      await fetchBookings();
      alert(`Booking status updated to ${status} successfully!`);
    } catch (err: any) {
      console.error('Error updating booking status:', err);
      alert(err.message || 'Failed to update booking status');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      rejected: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Bookings — PlayIndia Admin</title>
        <meta name="description" content="Manage all platform bookings" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        {/* Page header */}
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ bookings · operator view</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Session board.</h1>
            <p className="mt-3 text-floodlight/70 text-base">Monitor and direct every coach booking on the network.</p>
          </div>
          <button
            onClick={fetchBookings}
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
            </div>
            <button onClick={fetchBookings} className="link-athletic text-saffron flex-shrink-0">Retry →</button>
          </div>
        )}

        {/* Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S01 · total</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-floodlight">{stats.total}</div>
            <div className="mt-3 text-floodlight/75 text-sm">All bookings</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S02 · pending</div>
            <div className={`mt-4 font-display tnum text-3xl lg:text-4xl leading-none ${stats.pending > 0 ? 'text-saffron' : 'text-floodlight'}`}>{stats.pending}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Awaiting</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S03 · confirmed</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-lime">{stats.confirmed}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Confirmed</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S04 · completed</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-floodlight">{stats.completed}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Played</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S05 · cancelled</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-saffron">{stats.cancelled}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Cancelled</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ filters</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Search</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="User, coach or booking ID"
                className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30"
              >
                <option value="all">All status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchBookings}
                className="btn-lime w-full justify-center"
              >
                Refresh
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-lime animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading bookings…</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-line">
                    {['Booking ID', 'User', 'Coach', 'Schedule', 'Amount', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.length > 0 ? (
                    filteredBookings.map((booking) => (
                      <tr key={booking._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-lime">
                          {booking._id.substring(0, 8)}…
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="text-sm font-semibold text-floodlight">{booking.userId?.name || 'N/A'}</div>
                          <div className="text-xs font-mono text-muted">{booking.userId?.email || ''}</div>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="text-sm font-semibold text-floodlight">{booking.coachId?.name || 'N/A'}</div>
                          <div className="text-xs font-mono text-muted">{booking.coachId?.email || ''}</div>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-muted">
                          {booking.schedule?.date ? formatDate(booking.schedule.date) : 'N/A'}
                          {booking.schedule?.time && ` · ${booking.schedule.time}`}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap font-display tnum text-floodlight">
                          ₹{booking.totalAmount || 0}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            booking.status === 'confirmed' || booking.status === 'completed' ? 'border-lime/40 text-lime bg-lime/10' :
                            booking.status === 'pending' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            booking.status === 'cancelled' || booking.status === 'rejected' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            'border-line text-muted'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-sm">
                          <select
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking._id, e.target.value)}
                            className="text-xs font-mono uppercase tracking-wider bg-base border border-line text-floodlight px-3 py-2 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center">
                        <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No bookings found</div>
                        <div className="mt-2 text-floodlight/60 text-sm">New bookings will appear here as they happen</div>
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

export default AdminBookings;

