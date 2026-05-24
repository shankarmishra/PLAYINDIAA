import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

interface Order {
  _id: string;
  userId: any;
  storeId: any;
  items: any[];
  totalAmount: number;
  status: string;
  createdAt: string;
  deliveryAddress?: any;
}

const AdminOrders = () => {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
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

    fetchOrders();
  }, [router]);

  useEffect(() => {
    filterOrders();
  }, [orders, statusFilter, searchTerm]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/orders`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });

      const data = await response.json();
      setOrders(data.data || data.orders || []);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching orders:', err);
      setError(err.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const filterOrders = () => {
    let filtered = [...orders];

    if (statusFilter !== 'all') {
      filtered = filtered.filter(o => o.status === statusFilter);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(o =>
        o.userId?.name?.toLowerCase().includes(term) ||
        o.storeId?.name?.toLowerCase().includes(term) ||
        o._id.includes(term)
      );
    }

    setFilteredOrders(filtered);
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update order status');
      }

      await fetchOrders();
      alert(`Order status updated to ${status} successfully!`);
    } catch (err: any) {
      console.error('Error updating order status:', err);
      alert(err.message || 'Failed to update order status');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      returned: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
    totalRevenue: orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0),
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Orders — PlayIndia Admin</title>
        <meta name="description" content="Manage all platform orders" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        {/* Page header */}
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ orders · operator view</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Order book.</h1>
            <p className="mt-3 text-floodlight/70 text-base">Track and dispatch every store order across the network.</p>
          </div>
          <button
            onClick={fetchOrders}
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
            <button onClick={fetchOrders} className="link-athletic text-saffron flex-shrink-0">Retry →</button>
          </div>
        )}

        {/* Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S01 · all orders</div>
            <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{stats.total}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Total orders</div>
          </div>
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S02 · revenue</div>
            <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-lime">₹{stats.totalRevenue.toLocaleString()}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Gross revenue</div>
          </div>
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S03 · queue</div>
            <div className={`mt-4 font-display tnum text-4xl lg:text-5xl leading-none ${stats.pending > 0 ? 'text-saffron' : 'text-floodlight'}`}>{stats.pending}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Pending</div>
          </div>
          <div className="relative bg-base p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S04 · settled</div>
            <div className="mt-4 font-display tnum text-4xl lg:text-5xl leading-none text-floodlight">{stats.delivered}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Delivered</div>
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
                placeholder="User, store or order ID"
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
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
                <option value="returned">Returned</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchOrders}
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
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading orders…</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-line">
                    {['Order ID', 'User', 'Store', 'Items', 'Amount', 'Date', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                      <tr key={order._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-lime">
                          {order._id.substring(0, 8)}…
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="text-sm font-semibold text-floodlight">{order.userId?.name || 'N/A'}</div>
                          <div className="text-xs font-mono text-muted">{order.userId?.email || ''}</div>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-sm text-floodlight">
                          {order.storeId?.name || 'N/A'}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-muted">
                          {order.items?.length || 0} item(s)
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap font-display tnum text-floodlight">
                          ₹{order.totalAmount || 0}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-muted">
                          {formatDate(order.createdAt)}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            order.status === 'delivered' ? 'border-lime/40 text-lime bg-lime/10' :
                            order.status === 'pending' || order.status === 'processing' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            order.status === 'shipped' ? 'border-lime/40 text-lime bg-lime/10' :
                            order.status === 'cancelled' || order.status === 'returned' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            'border-line text-muted'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-sm">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                            className="text-xs font-mono uppercase tracking-wider bg-base border border-line text-floodlight px-3 py-2 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="returned">Returned</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="px-5 py-12 text-center">
                        <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No orders found</div>
                        <div className="mt-2 text-floodlight/60 text-sm">New orders will appear here as they happen</div>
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

export default AdminOrders;

