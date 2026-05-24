import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

const AdminSettings = () => {
  const router = useRouter();
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [settings, setSettings] = useState({
    platformName: 'TeamUp India',
    defaultCurrency: 'INR',
    defaultTimezone: 'Asia/Kolkata',
    coachCommission: 15,
    storeCommission: 10,
    deliveryCommission: 5,
    coachRegistration: true,
    storeRegistration: true,
    deliveryRegistration: true,
    tournamentFeature: true,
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

    fetch(`${BACKEND_API_URL}/api/admin/config/settings`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && res.data?.value) {
          setSettings((prev) => ({ ...prev, ...res.data.value }));
          if (res.data.updatedAt) setSavedAt(res.data.updatedAt);
        }
      })
      .catch(() => { /* keep defaults */ });
  }, [router]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${BACKEND_API_URL}/api/admin/config/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ value: settings }),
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

  const inputCls = "w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30";
  const labelCls = "block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2";

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Settings — PlayIndia Admin</title>
        <meta name="description" content="Admin panel for platform settings and configuration" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ settings · operator view</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">Control deck.</h1>
          <p className="mt-3 text-floodlight/70 text-base">Platform identity, commission baselines and feature toggles.</p>
        </div>

        <form onSubmit={handleSaveSettings}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div className="card p-6 lg:p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ general</div>
              <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">General settings</h3>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Platform Name</label>
                  <input
                    type="text"
                    value={settings.platformName}
                    onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Default Currency</label>
                  <select
                    value={settings.defaultCurrency}
                    onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
                    className={inputCls}
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Default Timezone</label>
                  <select
                    value={settings.defaultTimezone}
                    onChange={(e) => setSettings({ ...settings, defaultTimezone: e.target.value })}
                    className={inputCls}
                  >
                    <option value="Asia/Kolkata">(GMT+05:30) India Standard Time</option>
                    <option value="UTC">(GMT+00:00) GMT</option>
                    <option value="America/New_York">(GMT-05:00) EST</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="card p-6 lg:p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ commissions</div>
              <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Commission baselines</h3>
              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Coach Commission (%)</label>
                  <input
                    type="number"
                    value={settings.coachCommission}
                    onChange={(e) => setSettings({ ...settings, coachCommission: parseInt(e.target.value) || 0 })}
                    className={`${inputCls} font-display tnum text-xl`}
                  />
                </div>
                <div>
                  <label className={labelCls}>Store Commission (%)</label>
                  <input
                    type="number"
                    value={settings.storeCommission}
                    onChange={(e) => setSettings({ ...settings, storeCommission: parseInt(e.target.value) || 0 })}
                    className={`${inputCls} font-display tnum text-xl`}
                  />
                </div>
                <div>
                  <label className={labelCls}>Delivery Commission (%)</label>
                  <input
                    type="number"
                    value={settings.deliveryCommission}
                    onChange={(e) => setSettings({ ...settings, deliveryCommission: parseInt(e.target.value) || 0 })}
                    className={`${inputCls} font-display tnum text-xl`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6 lg:p-7 mb-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ features</div>
            <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Feature management</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {([
                { id: 'coachRegistration', label: 'Coach Registration' },
                { id: 'storeRegistration', label: 'Store Registration' },
                { id: 'deliveryRegistration', label: 'Delivery Registration' },
                { id: 'tournamentFeature', label: 'Tournament Feature' },
              ] as const).map((feat) => {
                const on = settings[feat.id];
                return (
                  <label
                    key={feat.id}
                    htmlFor={feat.id}
                    className={`flex items-center justify-between p-4 bg-base rounded-xl border cursor-pointer transition-colors ${
                      on ? 'border-lime/40' : 'border-line hover:border-lime/30'
                    }`}
                  >
                    <span className="font-display text-floodlight text-sm uppercase tracking-wide">{feat.label}</span>
                    <span className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${on ? 'bg-lime' : 'bg-line'}`}>
                      <input
                        type="checkbox"
                        id={feat.id}
                        checked={on}
                        onChange={(e) => setSettings({ ...settings, [feat.id]: e.target.checked })}
                        className="sr-only"
                      />
                      <span className={`inline-block h-5 w-5 rounded-full bg-base transition-transform ${on ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center gap-3 flex-wrap">
            <button
              type="submit"
              disabled={loading}
              className="btn-lime !py-3 !px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving…' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-ghost !py-3 !px-8"
            >
              Reset to default
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminSettings;
