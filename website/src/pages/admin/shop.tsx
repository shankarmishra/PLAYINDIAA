import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import axios from 'axios';
import { BACKEND_API_URL } from '../../config/constants';

interface ShopAnalytics {
  overview: {
    totalStores: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    averageOrderValue: number;
  };
  storeAnalytics: Array<{
    _id: string;
    storeName: string;
    storeEmail: string;
    createdAt: string;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    lastProductAdded: string;
  }>;
  productAnalytics: Array<{
    _id: string;
    name: string;
    category: string;
    price: { selling: number };
    inventory: { quantity: number; totalSold: number };
    ratings: { average: number };
    createdAt: string;
    storeName: string;
  }>;
  orderStatusBreakdown: Array<{
    _id: string;
    count: number;
    totalAmount: number;
  }>;
  revenueByDate: Array<{
    _id: string;
    revenue: number;
    orders: number;
  }>;
  topSellingProducts: Array<{
    _id: string;
    name: string;
    category: string;
    inventory: { totalSold: number };
    revenue: number;
    storeId: { storeName: string };
  }>;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

const AdminShopPage = () => {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<ShopAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState<string>('');
  const [dateRange, setDateRange] = useState({ startDate: '', endDate: '' });
  const [showModal, setShowModal] = useState(false);
  const [selectedStoreDetails, setSelectedStoreDetails] = useState<any>(null);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  const API_BASE = BACKEND_API_URL;

  useEffect(() => {
    loadAnalytics();
  }, [selectedStore, dateRange]);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const showToast = (type: 'success' | 'error' | 'info', message: string) => {
    setToastMessage({ type, message });
  };

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const params: any = {};
      if (selectedStore) params.storeId = selectedStore;
      if (dateRange.startDate) params.startDate = dateRange.startDate;
      if (dateRange.endDate) params.endDate = dateRange.endDate;

      const response = await axios.get<ApiResponse<ShopAnalytics>>(`${API_BASE}/api/admin/shop/analytics`, {
        headers: { Authorization: `Bearer ${token}` },
        params,
      });

      if (response.data.success) {
        setAnalytics(response.data.data);
      }
    } catch (error: any) {
      showToast('error', error.response?.data?.message || 'Failed to load shop analytics');
    } finally {
      setLoading(false);
    }
  };

  const viewStoreDetails = async (storeId: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get<ApiResponse<any>>(`${API_BASE}/api/admin/shop/stores/${storeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        setSelectedStoreDetails(response.data.data);
        setShowModal(true);
      }
    } catch (error: any) {
      showToast('error', 'Failed to load store details');
    }
  };

  const exportData = () => {
    showToast('info', 'Export functionality coming soon');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base text-floodlight">
        <Head>
          <title>Shop — PlayIndia Admin</title>
        </Head>
        <AdminNav />
        <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-lime animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading shop analytics…</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Shop — PlayIndia Admin</title>
      </Head>
      <AdminNav />
      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        {/* Toast Notification */}
        {toastMessage && (
          <div
            className={`fixed top-4 right-4 z-50 px-5 py-3 rounded-lg shadow-2xl border font-mono text-xs uppercase tracking-[0.22em] ${
              toastMessage.type === 'error'
                ? 'border-saffron/40 bg-saffron/20 text-saffron'
                : toastMessage.type === 'success'
                ? 'border-lime/40 bg-lime/20 text-lime'
                : 'border-line bg-surface text-floodlight'
            }`}
          >
            {toastMessage.message}
          </div>
        )}

        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ shop · operator view</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Store grid.</h1>
            <p className="mt-3 text-floodlight/70 text-base">Network of stores, top inventory and order pipeline.</p>
          </div>
          <button
            onClick={exportData}
            className="btn-ghost !py-2.5 !px-4 text-xs"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export data
          </button>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ filters</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Start date</label>
              <input
                placeholder="Start Date"
                type="date"
                value={dateRange.startDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDateRange({ ...dateRange, startDate: e.target.value })}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">End date</label>
              <input
                placeholder="End Date"
                type="date"
                value={dateRange.endDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDateRange({ ...dateRange, endDate: e.target.value })}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Store</label>
              <select
                value={selectedStore}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedStore(e.target.value)}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30"
              >
                <option value="">All Stores</option>
                {analytics?.storeAnalytics.map((store) => (
                  <option key={store._id} value={store._id}>
                    {store.storeName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-6">
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S01 · stores</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-floodlight">{analytics?.overview.totalStores || 0}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Total stores</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S02 · products</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-floodlight">{analytics?.overview.totalProducts || 0}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Total products</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S03 · orders</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-floodlight">{analytics?.overview.totalOrders || 0}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Total orders</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S04 · revenue</div>
            <div className="mt-4 font-display tnum text-2xl lg:text-3xl leading-none text-lime">₹{analytics?.overview.totalRevenue?.toLocaleString() || 0}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Total revenue</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S05 · AOV</div>
            <div className="mt-4 font-display tnum text-2xl lg:text-3xl leading-none text-floodlight">₹{Math.round(analytics?.overview.averageOrderValue || 0).toLocaleString()}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Avg order value</div>
          </div>
        </div>

        {/* Store Analytics Table */}
        <div className="card p-6 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ stores</div>
          <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Store analytics</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-line">
                  {['Store Name', 'Email', 'Products', 'Orders', 'Revenue', 'Last Added', 'Actions'].map((h, i) => (
                    <th key={h} className={`px-5 py-3 ${i >= 2 && i <= 4 ? 'text-right' : 'text-left'} text-[10px] font-mono uppercase tracking-[0.22em] text-muted`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {analytics?.storeAnalytics.map((store) => (
                  <tr key={store._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                    <td className="px-5 py-3.5 whitespace-nowrap font-semibold text-floodlight">{store.storeName}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-muted">{store.storeEmail}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-right font-display tnum text-floodlight">{store.totalProducts}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-right font-display tnum text-floodlight">{store.totalOrders}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-right font-display tnum text-lime">₹{store.totalRevenue?.toLocaleString() || 0}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-muted">
                      {store.lastProductAdded ? new Date(store.lastProductAdded).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <button
                        onClick={() => viewStoreDetails(store._id)}
                        className="p-2 text-lime hover:bg-lime/10 rounded-lg transition-colors border border-line hover:border-lime/40"
                        aria-label="View Details"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Selling Products */}
        <div className="card p-6 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ top sellers</div>
          <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Top selling products</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-line">
                  {['Product', 'Category', 'Store', 'Units sold', 'Revenue'].map((h, i) => (
                    <th key={h} className={`px-5 py-3 ${i >= 3 ? 'text-right' : 'text-left'} text-[10px] font-mono uppercase tracking-[0.22em] text-muted`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {analytics?.topSellingProducts.map((product) => (
                  <tr key={product._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                    <td className="px-5 py-3.5 whitespace-nowrap font-semibold text-floodlight">{product.name}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border border-line text-lime bg-lime/5">{product.category}</span>
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-sm text-floodlight">{product.storeId?.storeName || 'N/A'}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-right font-display tnum text-floodlight">{product.inventory?.totalSold || 0}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-right font-display tnum text-lime">₹{product.revenue?.toLocaleString() || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Status Breakdown */}
        <div className="card p-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ pipeline</div>
          <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Order status breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {analytics?.orderStatusBreakdown.map((status) => (
              <div key={status._id} className="p-5 bg-base border border-line rounded-xl hover:border-lime/40 transition-colors">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-2">{status._id.toUpperCase()}</p>
                <p className="font-display tnum text-3xl text-lime">{status.count}</p>
                <p className="text-sm text-floodlight/70 mt-1 font-mono">₹{status.totalAmount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Store Details Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setShowModal(false)}>
            <div className="bg-surface border border-line rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto text-floodlight" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 border-b border-line flex justify-between items-center">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">/ store · details</div>
                  <h3 className="display text-floodlight text-2xl mt-1">Store dossier</h3>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-muted hover:text-saffron transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-6">
                {selectedStoreDetails && (
                  <div>
                    <p className="font-display text-floodlight text-base mb-3 uppercase tracking-wide">Store information</p>
                    <div className="space-y-1.5 text-sm mb-5">
                      <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Name</span> <span className="text-floodlight ml-2">{selectedStoreDetails.store.storeName}</span></p>
                      <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Email</span> <span className="text-floodlight ml-2">{selectedStoreDetails.store.storeEmail}</span></p>
                      <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Created</span> <span className="text-floodlight ml-2 font-mono text-xs">{new Date(selectedStoreDetails.store.createdAt).toLocaleDateString()}</span></p>
                    </div>

                    <p className="font-display text-floodlight text-base mb-3 uppercase tracking-wide">Statistics</p>
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {[
                        { label: 'Total Products', value: selectedStoreDetails.stats.totalProducts, accent: false },
                        { label: 'Active Products', value: selectedStoreDetails.stats.activeProducts, accent: false },
                        { label: 'Total Orders', value: selectedStoreDetails.stats.totalOrders, accent: false },
                        { label: 'Total Revenue', value: `₹${selectedStoreDetails.stats.totalRevenue.toLocaleString()}`, accent: true },
                      ].map((stat) => (
                        <div key={stat.label} className="bg-base border border-line p-4 rounded-lg">
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{stat.label}</p>
                          <p className={`font-display tnum text-xl mt-2 ${stat.accent ? 'text-lime' : 'text-floodlight'}`}>{stat.value}</p>
                        </div>
                      ))}
                    </div>

                    <p className="font-display text-floodlight text-base mb-3 uppercase tracking-wide">Recent products ({selectedStoreDetails.products.length})</p>
                    <div className="max-h-60 overflow-y-auto space-y-2">
                      {selectedStoreDetails.products.slice(0, 5).map((product: any) => (
                        <div key={product._id} className="p-3 bg-base border border-line rounded-lg hover:border-lime/40 transition-colors">
                          <p className="font-semibold text-floodlight text-sm">{product.name}</p>
                          <p className="text-xs font-mono text-muted mt-1">
                            <span className="text-lime">₹{product.price.selling}</span> · Added {new Date(product.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminShopPage;
