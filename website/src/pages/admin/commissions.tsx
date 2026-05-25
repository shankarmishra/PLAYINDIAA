import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

const AdminCommissions = () => {
  const router = useRouter();
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [commissionRates, setCommissionRates] = useState({
    coach: 15,
    store: 10,
    delivery: 5,
    tournament: 20,
  });
  const [loading, setLoading] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

    // Load existing rates from backend
    fetch(`${BACKEND_API_URL}/api/admin/config/commissions`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && res.data?.value) {
          setCommissionRates({ ...commissionRates, ...res.data.value });
          if (res.data.updatedAt) setSavedAt(res.data.updatedAt);
        }
      })
      .catch(() => { /* keep defaults */ });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const handleUpdateRates = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${BACKEND_API_URL}/api/admin/config/commissions`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ value: commissionRates }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Save failed');
      setSavedAt(data.data?.updatedAt || new Date().toISOString());
    } catch (err: any) {
      setError(err.message || 'Could not reach the server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Commissions — PlayIndia Admin</title>
        <meta name="description" content="Manage commission rates and view payout reports" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ commissions · operator view</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">Revenue split.</h1>
          <p className="mt-3 text-floodlight/70 text-base">Tune commission rates per stream and pull payout reports.</p>
        </div>

        {/* Commission Settings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          <div className="card p-6 lg:p-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ live rates</div>
            <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Current rates</h2>
            <div className="space-y-1">
              {[
                { label: 'Coach bookings', value: commissionRates.coach },
                { label: 'Store sales', value: commissionRates.store },
                { label: 'Delivery fees', value: commissionRates.delivery },
                { label: 'Tournament entry', value: commissionRates.tournament },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center py-3 border-b border-line last:border-0">
                  <span className="text-floodlight text-sm">{row.label}</span>
                  <span className="font-display tnum text-2xl text-saffron">{row.value}<span className="text-muted text-sm">%</span></span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6 lg:p-7 lg:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ update</div>
            <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Update commission rates</h2>
            <form onSubmit={handleUpdateRates} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {([
                  { key: 'coach', label: 'Coach bookings (%)' },
                  { key: 'store', label: 'Store sales (%)' },
                  { key: 'delivery', label: 'Delivery fees (%)' },
                  { key: 'tournament', label: 'Tournament entry (%)' },
                ] as const).map((field) => (
                  <div key={field.key}>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">{field.label}</label>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      value={commissionRates[field.key]}
                      onChange={(e) => setCommissionRates({ ...commissionRates, [field.key]: parseInt(e.target.value) || 0 })}
                      className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 font-display tnum text-xl"
                    />
                  </div>
                ))}
              </div>
              <div className="pt-4 flex items-center justify-between flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-lime !py-2.5 !px-6 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Saving…' : 'Save rates'}
                </button>
                <div className="text-[11px] font-mono uppercase tracking-[0.18em]">
                  {error ? (
                    <span className="text-saffron">⚠ {error}</span>
                  ) : savedAt ? (
                    <span className="text-saffron">✓ Saved · {new Date(savedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                  ) : (
                    <span className="text-muted">Live config · /api/admin/config/commissions</span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Export Options */}
        <div className="card p-6 lg:p-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ export</div>
          <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: 'Revenue report', sub: 'Gross sales · GMV breakdown' },
              { title: 'Commission report', sub: 'Per-role earnings · cuts' },
              { title: 'Full financial data', sub: 'Settlements · taxes · payouts' },
            ].map((card) => (
              <button key={card.title} className="bg-base hover:bg-surface-2/40 border border-line hover:border-saffron/40 p-5 rounded-xl text-left transition-colors group">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Download</div>
                <h3 className="mt-2 font-display text-floodlight text-base uppercase tracking-wide">{card.title}</h3>
                <p className="mt-1 text-floodlight/60 text-xs">{card.sub}</p>
                <div className="mt-3 font-mono text-[10px] text-saffron uppercase tracking-[0.22em]">CSV →</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCommissions;
