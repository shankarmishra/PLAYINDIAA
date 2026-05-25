import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

const AdminReports = () => {
  const router = useRouter();
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [reportType, setReportType] = useState<string>('overview');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState<any>(null);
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
  }, [router]);

  const generateReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const params = new URLSearchParams({ type: reportType });
      if (dateRange.start) params.set('from', dateRange.start);
      if (dateRange.end)   params.set('to',   dateRange.end);
      const res = await fetch(`${BACKEND_API_URL}/api/admin/reports/generate?${params.toString()}`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Report failed');
      setReportData({
        type: reportType,
        dateRange,
        generatedAt: data.data?.generatedAt || new Date().toISOString(),
        data: data.data,
      });
    } catch (err: any) {
      setError(err.message || 'Could not reach the server');
    } finally {
      setLoading(false);
    }
  };

  const exportReport = (format: 'csv' | 'pdf' | 'excel') => {
    if (!reportData?.data) {
      alert('Generate a report first.');
      return;
    }
    // Client-side CSV export from the JSON we already have
    if (format === 'csv') {
      const flat = flatten(reportData.data);
      const csv = [Object.keys(flat).join(','), Object.values(flat).join(',')].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `playindia-${reportType}-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    alert(`${format.toUpperCase()} export coming soon — try CSV for now.`);
  };

  // Flatten nested data for CSV
  const flatten = (obj: any, prefix = ''): Record<string, any> => {
    const out: Record<string, any> = {};
    for (const k in obj) {
      const v = obj[k];
      const key = prefix ? `${prefix}.${k}` : k;
      if (v !== null && typeof v === 'object' && !Array.isArray(v)) Object.assign(out, flatten(v, key));
      else out[key] = Array.isArray(v) ? v.length : v;
    }
    return out;
  };

  const inputCls = "w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30";
  const labelCls = "block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2";

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Reports — PlayIndia Admin</title>
        <meta name="description" content="Generate and export platform reports" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ reports · operator view</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">Data printouts.</h1>
          <p className="mt-3 text-floodlight/70 text-base">Generate, preview and export operator reports by date range.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Report Configuration */}
          <div className="lg:col-span-1">
            <div className="card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ configure</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Generate report</h2>

              <div className="space-y-4">
                <div>
                  <label className={labelCls}>Report Type</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    className={inputCls}
                  >
                    <option value="users">User Report</option>
                    <option value="bookings">Bookings Report</option>
                    <option value="orders">Orders Report</option>
                    <option value="revenue">Revenue Report</option>
                    <option value="coaches">Coaches Report</option>
                    <option value="stores">Stores Report</option>
                    <option value="delivery">Delivery Report</option>
                    <option value="support">Support Tickets Report</option>
                  </select>
                </div>

                <div>
                  <label className={labelCls}>Start Date</label>
                  <input
                    type="date"
                    value={dateRange.start}
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>End Date</label>
                  <input
                    type="date"
                    value={dateRange.end}
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                    className={inputCls}
                  />
                </div>

                <button
                  onClick={generateReport}
                  disabled={loading}
                  className="btn-lime w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Generating…' : 'Generate report'}
                </button>
              </div>

              {reportData && (
                <div className="mt-6 pt-6 border-t border-line">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-3">/ export</div>
                  <div className="space-y-2">
                    <button
                      onClick={() => exportReport('csv')}
                      className="w-full bg-base hover:bg-surface-2/60 border border-line hover:border-saffron/40 text-floodlight font-display text-xs uppercase tracking-wider py-2.5 px-4 rounded-lg transition-colors"
                    >
                      Export as CSV
                    </button>
                    <button
                      onClick={() => exportReport('pdf')}
                      className="w-full bg-base hover:bg-surface-2/60 border border-line hover:border-saffron/40 text-floodlight font-display text-xs uppercase tracking-wider py-2.5 px-4 rounded-lg transition-colors"
                    >
                      Export as PDF
                    </button>
                    <button
                      onClick={() => exportReport('excel')}
                      className="w-full bg-base hover:bg-surface-2/60 border border-line hover:border-saffron/40 text-floodlight font-display text-xs uppercase tracking-wider py-2.5 px-4 rounded-lg transition-colors"
                    >
                      Export as Excel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Report Preview */}
          <div className="lg:col-span-2">
            <div className="card p-6 min-h-[400px]">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ preview</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl mb-5">Report preview</h2>

              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
                  <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Generating report…</p>
                </div>
              ) : reportData ? (
                <div className="space-y-4">
                  <div className="bg-base border border-line p-5 rounded-xl">
                    <h3 className="font-display text-floodlight text-base mb-3 uppercase tracking-wide">Details</h3>
                    <div className="space-y-1.5 text-sm">
                      <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Type</span> <span className="text-floodlight ml-2">{reportData.type}</span></p>
                      <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Range</span> <span className="text-floodlight ml-2 font-mono">{reportData.dateRange.start || '—'} → {reportData.dateRange.end || '—'}</span></p>
                      <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Generated</span> <span className="text-floodlight ml-2 font-mono text-xs">{new Date(reportData.generatedAt).toLocaleString()}</span></p>
                    </div>
                  </div>
                  <div className="bg-base border border-line p-5 rounded-xl">
                    <p className="text-floodlight/70 font-mono text-sm">{reportData.data}</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16 text-muted">
                  <div className="font-display text-saffron text-4xl mb-3">—</div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em]">No report yet</p>
                  <p className="mt-2 text-floodlight/60 text-sm">Configure and generate a report to see preview</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;

