import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ApiService } from '../../utils/api';
import StoreLayout from '../../components/StoreLayout';
import StoreErrorDisplay from '../../components/StoreErrorDisplay';

const StoreProfilePage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [storeProfile, setStoreProfile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      loadProfile();
    }
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
      if (!token) {
        router.push('/login');
        return;
      }

      const response: any = await Promise.race([
        ApiService.stores.getProfile(),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 15000)
        )
      ]) as any;

      if (response.data?.success) {
        setStoreProfile(response.data.data);
      }
    } catch (err: any) {
      // Check if error should be suppressed
      if (!err.suppressLog && !err.isNotFound && err.message !== 'Request timeout') {
        console.error('Error loading profile:', err);
      }
      
      // Check for "not found" errors
      const errorMessage = err.response?.data?.message || err.message || '';
      const isNotFound = err.isNotFound || 
                        err.response?.status === 404 || 
                        errorMessage.toLowerCase().includes('not found') ||
                        errorMessage.toLowerCase().includes('store profile not found');
      
      if (isNotFound) {
        err.isHandled = true;
        setLoading(false);
        router.replace('/store/register');
        return;
      }
      
      setError(err.response?.data?.message || err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <StoreLayout title="Store Profile - TeamUp India" description="View your store profile">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
          <div className="border border-line rounded-2xl py-20 text-center">
            <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
            <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading profile…</p>
          </div>
        </div>
      </StoreLayout>
    );
  }

  const statusChipClass = (status?: string) => {
    const s = status?.toLowerCase();
    if (s === 'active') return 'border-lime/40 text-lime bg-lime/10';
    if (s === 'pending') return 'border-saffron/40 text-saffron bg-saffron/10';
    return 'border-saffron/40 text-saffron bg-saffron/10';
  };

  return (
    <StoreLayout title="Store Profile - TeamUp India" description="View your store profile">
      <div className="max-w-5xl mx-auto px-5 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ store · profile</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">Your shop.</h1>
          <p className="mt-3 text-floodlight/70 max-w-xl">
            Profile, performance, and the contact details we hand to customers.
          </p>
        </div>

        {error && (
          <div className="mb-6">
            <StoreErrorDisplay
              error={error}
              onRetry={() => {
                setError(null);
                hasFetchedRef.current = false;
                loadProfile();
              }}
            />
          </div>
        )}

        {storeProfile && (
          <div className="space-y-6">
            {/* Identity card */}
            <div className="card p-6 lg:p-8 relative overflow-hidden">
              <div className="floodlight absolute inset-0 opacity-40 pointer-events-none" />
              <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ storefront</div>
                  <h2 className="mt-2 display text-floodlight text-3xl lg:text-4xl">
                    {storeProfile.storeName || 'Store name'}
                  </h2>
                  <p className="mt-2 text-floodlight/70">{storeProfile.ownerName || 'Owner'}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1.5 rounded-full border ${statusChipClass(storeProfile.status)}`}>
                    <span className="w-1 h-1 rounded-full bg-current" />
                    {storeProfile.status || 'pending'}
                  </span>
                  {storeProfile.verified && (
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1.5 rounded-full border border-lime/40 text-lime bg-lime/10">
                      ✓ Verified
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Stats */}
            {storeProfile.stats && (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
                {[
                  { idx: 'S01', label: 'Total orders', sub: 'All time', value: (storeProfile.stats.totalOrders || 0).toString(), tone: 'floodlight' },
                  { idx: 'S02', label: 'Total revenue', sub: 'All time', value: `₹${storeProfile.stats.totalRevenue?.toLocaleString() || '0'}`, tone: 'saffron' },
                  { idx: 'S03', label: 'Average rating', sub: 'Stars', value: storeProfile.stats.averageRating?.toFixed(1) || '0.0', tone: 'floodlight' },
                ].map((s) => (
                  <div key={s.idx} className="bg-base p-6 lg:p-7">
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                      {s.idx} · {s.sub}
                    </div>
                    <div className={`mt-4 font-display tnum text-4xl lg:text-5xl leading-none ${s.tone === 'saffron' ? 'text-saffron' : 'text-floodlight'}`}>
                      {s.value}
                    </div>
                    <div className="mt-3 text-floodlight/75 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Store information */}
            <div className="card p-6 lg:p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-1">/ details</div>
              <h2 className="display text-floodlight text-2xl mb-5">Store information</h2>
              <dl className="text-sm">
                {[
                  ['Store name', storeProfile.storeName || 'N/A'],
                  ['Owner name', storeProfile.ownerName || 'N/A'],
                  ['GST number', storeProfile.gst?.number || 'Not provided'],
                  ['Category', storeProfile.category || 'N/A'],
                  ['Email', storeProfile.userId?.email || 'N/A'],
                  ['Phone', storeProfile.contact?.phone || storeProfile.userId?.mobile || 'N/A'],
                  ['Address', storeProfile.address?.street
                    ? `${storeProfile.address.street}, ${storeProfile.address.city || ''}, ${storeProfile.address.state || ''} - ${storeProfile.address.pincode || ''}`
                    : 'Not provided'],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3 border-b border-line last:border-0">
                    <dt className="text-floodlight/60">{label}</dt>
                    <dd className="text-floodlight text-right max-w-[60%]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Top products */}
            {storeProfile.products && storeProfile.products.length > 0 && (
              <div className="card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-1">/ catalog</div>
                <h2 className="display text-floodlight text-2xl mb-5">Top products</h2>
                <div className="space-y-1">
                  {storeProfile.products.slice(0, 5).map((product: any, index: number) => (
                    <div key={product._id || index} className="flex justify-between gap-4 py-3 border-b border-line last:border-0 text-sm">
                      <span className="text-floodlight">{product.name}</span>
                      <span className="font-mono text-muted">
                        Stock {product.inventory?.quantity || 0} · ₹{product.price?.selling?.toLocaleString() || '0'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Link href="/store/settings" className="btn-lime" style={{ background: 'var(--color-saffron)' }}>
                Edit profile
                <span aria-hidden>→</span>
              </Link>
              <Link href="/store/products" className="btn-ghost">
                Manage products
              </Link>
            </div>
          </div>
        )}
      </div>
    </StoreLayout>
  );
};

export default StoreProfilePage;
