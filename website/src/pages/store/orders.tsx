import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { ApiService } from '../../utils/api';
import StoreLayout from '../../components/StoreLayout';
import StoreErrorDisplay from '../../components/StoreErrorDisplay';
import Head from 'next/head';

interface Order {
  _id: string;
  orderNumber?: string;
  orderId?: string;
  totalAmount: number;
  status: string;
  payment: {
    method: string;
    status: string;
  };
  shipping: {
    address: {
      street: string;
      city: string;
      state: string;
      pincode: string;
    };
  };
  items: Array<{
    name: string;
    quantity: number;
    total: number;
  }>;
  userId?: {
    name: string;
    email: string;
    mobile: string;
  };
  createdAt: string;
}

const StoreOrdersPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadOrders();
  }, [selectedStatus]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
      if (!token) {
        router.push('/login');
        return;
      }

      // Check store profile first
      let profileResponse: any;
      try {
        profileResponse = await ApiService.stores.getProfile();
      } catch (profileErr: any) {
        // Check if error should be suppressed
        if (!profileErr.suppressLog && !profileErr.isNotFound) {
          console.error('Error loading store profile:', profileErr);
        }
        
        const errorMessage = profileErr.response?.data?.message || profileErr.message || '';
        const isNotFound = profileErr.isNotFound || 
                          profileErr.response?.status === 404 || 
                          errorMessage.toLowerCase().includes('not found') ||
                          errorMessage.toLowerCase().includes('store profile not found') ||
                          errorMessage.toLowerCase().includes('store profile not found for current user');
        
        if (isNotFound) {
          profileErr.isHandled = true;
          setLoading(false);
          router.replace('/store/register');
          return;
        }
        
        setError(profileErr.response?.data?.message || profileErr.message || 'Failed to load store profile');
        setLoading(false);
        return;
      }

      if (!profileResponse?.data?.success) {
        setLoading(false);
        router.replace('/store/register');
        return;
      }

      const params: any = {};
      if (selectedStatus !== 'all') {
        params.status = selectedStatus;
      }

      const response: any = await Promise.race([
        ApiService.orders.getStoreOrders(params),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 15000)
        )
      ]) as any;

      if (response.data?.success) {
        setOrders(response.data.data || []);
      }
    } catch (err: any) {
      // Check if error was already handled
      if (err.isHandled) {
        return;
      }
      
      console.error('Error loading orders:', err);
      setError(err.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      await ApiService.orders.updateOrderStatus(orderId, { status: newStatus });
      alert('Order status updated successfully');
      await loadOrders();
      setShowModal(false);
    } catch (err: any) {
      alert(err.message || 'Failed to update order status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-purple-100 text-purple-800';
      case 'shipped': return 'bg-cyan-100 text-cyan-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getNextStatus = (currentStatus: string) => {
    const statusFlow = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
    const currentIndex = statusFlow.indexOf(currentStatus.toLowerCase());
    if (currentIndex < statusFlow.length - 1) {
      return statusFlow[currentIndex + 1];
    }
    return null;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <StoreLayout title="Store Orders - TeamUp India" description="Manage your store orders">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading orders…</p>
          </div>
        </div>
      </StoreLayout>
    );
  }

  const statusChipClass = (status: string) => {
    const s = status?.toLowerCase();
    if (s === 'delivered') return 'border-lime/40 text-lime bg-lime/10';
    if (s === 'shipped' || s === 'confirmed') return 'border-lime/30 text-lime bg-lime/5';
    if (s === 'processing' || s === 'pending') return 'border-saffron/40 text-saffron bg-saffron/10';
    if (s === 'cancelled') return 'border-saffron/40 text-saffron bg-saffron/10';
    return 'border-line text-floodlight bg-surface-2/40';
  };

  return (
    <StoreLayout title="Store Orders - TeamUp India" description="Manage your store orders">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ store · orders</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">Order desk.</h1>
          <p className="mt-3 text-floodlight/70 max-w-xl">
            Filter by status, open the detail, and push each order to the next leg.
          </p>
        </div>

        {error && (
          <div className="mb-6">
            <StoreErrorDisplay
              error={error}
              onRetry={() => {
                setError(null);
                loadOrders();
              }}
            />
          </div>
        )}

        {/* Status filters */}
        <div className="mb-6 flex gap-2 overflow-x-auto -mx-1 px-1">
          {['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`flex-shrink-0 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] transition-colors border ${
                selectedStatus === status
                  ? 'bg-saffron text-base border-saffron'
                  : 'bg-base text-floodlight/80 border-line hover:border-saffron/60'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Orders table */}
        <div className="card overflow-hidden">
          {orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-line">
                    {['Order', 'Customer', 'Date', 'Amount', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                      <td className="px-5 py-3.5 text-sm font-mono text-floodlight">
                        #{order.orderNumber || order.orderId || order._id.slice(-6)}
                      </td>
                      <td className="px-5 py-3.5 text-sm text-floodlight">
                        {order.userId?.name || 'Unknown customer'}
                      </td>
                      <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-5 py-3.5 text-sm font-display tnum text-floodlight whitespace-nowrap">
                        ₹{order.totalAmount.toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusChipClass(order.status)}`}>
                          <span className="w-1 h-1 rounded-full bg-current" />
                          {order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <button
                          onClick={() => {
                            setSelectedOrder(order);
                            setShowModal(true);
                          }}
                          className="link-athletic text-saffron mr-4"
                        >
                          View →
                        </button>
                        {getNextStatus(order.status) && (
                          <button
                            onClick={() => handleStatusUpdate(order._id, getNextStatus(order.status)!)}
                            className="link-athletic text-lime"
                          >
                            Advance →
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-5 py-14 text-center">
              <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No orders found</div>
              <p className="mt-2 text-floodlight/60 text-sm">
                {selectedStatus !== 'all'
                  ? `No orders with status "${selectedStatus}".`
                  : 'Orders will appear here when customers place them.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Order detail modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-base/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-0">
            <div className="p-6 border-b border-line flex items-center justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron">/ order detail</div>
                <h2 className="mt-1 display text-floodlight text-2xl">
                  #{selectedOrder.orderNumber || selectedOrder.orderId || selectedOrder._id.slice(-6)}
                </h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-9 h-9 rounded-full border border-line text-muted hover:text-floodlight hover:border-saffron transition-colors flex items-center justify-center"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6 text-sm">
              <section>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">/ order</div>
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-line">
                    <span className="text-floodlight/60">Date</span>
                    <span className="font-mono text-floodlight">{formatDate(selectedOrder.createdAt)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-line">
                    <span className="text-floodlight/60">Total amount</span>
                    <span className="font-display tnum text-saffron text-lg">₹{selectedOrder.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-line">
                    <span className="text-floodlight/60">Status</span>
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusChipClass(selectedOrder.status)}`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {selectedOrder.status}
                    </span>
                  </div>
                </div>
              </section>

              <section>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">/ customer</div>
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-line">
                    <span className="text-floodlight/60">Name</span>
                    <span className="text-floodlight">{selectedOrder.userId?.name || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-line">
                    <span className="text-floodlight/60">Email</span>
                    <span className="font-mono text-floodlight">{selectedOrder.userId?.email || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-line">
                    <span className="text-floodlight/60">Mobile</span>
                    <span className="font-mono text-floodlight">{selectedOrder.userId?.mobile || 'N/A'}</span>
                  </div>
                </div>
              </section>

              <section>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">/ shipping</div>
                <p className="text-floodlight/85">
                  {selectedOrder.shipping.address.street}<br />
                  {selectedOrder.shipping.address.city}, {selectedOrder.shipping.address.state} — {selectedOrder.shipping.address.pincode}
                </p>
              </section>

              <section>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">/ items</div>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-line">
                      <span className="text-floodlight">{item.name} <span className="text-muted">× {item.quantity}</span></span>
                      <span className="font-display tnum text-floodlight">₹{item.total.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </section>

              {getNextStatus(selectedOrder.status) && (
                <button
                  onClick={() => handleStatusUpdate(selectedOrder._id, getNextStatus(selectedOrder.status)!)}
                  className="btn-lime w-full justify-center"
                  style={{ background: 'var(--color-saffron)' }}
                >
                  Mark as {getNextStatus(selectedOrder.status)?.toUpperCase()}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </StoreLayout>
  );
};

export default StoreOrdersPage;
