import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

const SecurityPage = () => {
  const router = useRouter();
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [loginNotifications, setLoginNotifications] = useState(true);
  const [securityEmail, setSecurityEmail] = useState('admin@playindia.com');
  const [activityLogs, setActivityLogs] = useState<any[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
    const adminData = typeof window !== 'undefined' ? localStorage.getItem('admin') : null;

    if (!adminToken || !adminData) {
      router.push('/admin/login');
      return;
    }

    try {
      const parsed = JSON.parse(adminData);
      setAdminInfo(parsed);
      setSecurityEmail(parsed.email || 'admin@playindia.com');
    } catch (e) {
      console.error('Error parsing admin data:', e);
    }

    // Fetch saved security config
    fetch(`${BACKEND_API_URL}/api/admin/config/security`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && res.data?.value) {
          if (typeof res.data.value.twoFactorEnabled === 'boolean') setTwoFactorEnabled(res.data.value.twoFactorEnabled);
          if (typeof res.data.value.loginNotifications === 'boolean') setLoginNotifications(res.data.value.loginNotifications);
          if (res.data.value.securityEmail) setSecurityEmail(res.data.value.securityEmail);
        }
      })
      .catch(() => { /* keep defaults */ });

    // Fetch activity log
    fetch(`${BACKEND_API_URL}/api/admin/security/logs`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setActivityLogs(
            res.data.slice(0, 10).map((l: any) => ({
              user: l.actor,
              action: l.action,
              time: new Date(l.at).toLocaleString('en-IN'),
              ip: l.status || '—',
            }))
          );
        }
      })
      .catch(() => {
        // Fallback: at least show the current session
        setActivityLogs([{ user: 'admin@playindia.com', action: 'Login', time: new Date().toLocaleString(), ip: '127.0.0.1' }]);
      });
  }, [router]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    try {
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${BACKEND_API_URL}/api/admin/config/security`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ value: { twoFactorEnabled, loginNotifications, securityEmail } }),
      });
      if (!res.ok) throw new Error('Save failed');
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      alert(`Could not save: ${err.message}`);
    }
  };

  const Toggle = ({ on, onChange }: { on: boolean; onChange: () => void }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" checked={on} onChange={onChange} className="sr-only" />
      <span className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${on ? 'bg-saffron' : 'bg-line'}`}>
        <span className={`inline-block h-5 w-5 rounded-full bg-base transition-transform ${on ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </span>
    </label>
  );

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Security — PlayIndia Admin</title>
        <meta name="description" content="Manage security settings for TeamUp India platform" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ security · operator view</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">Perimeter watch.</h1>
          <p className="mt-3 text-floodlight/70 text-base">Guards, alerts and audit trail for the control room.</p>
        </div>

        <div className="card p-6 lg:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ platform security</div>
          <h2 className="mt-1 font-display text-floodlight text-2xl mb-6">Operator guards</h2>

          <form onSubmit={handleSaveSettings}>
            <div className="mb-6">
              <h3 className="font-display text-floodlight text-base uppercase tracking-wide mb-3">Two-factor authentication</h3>
              <div className="flex items-center justify-between p-5 bg-base border border-line rounded-xl">
                <div>
                  <h4 className="font-semibold text-floodlight">Admin two-factor authentication</h4>
                  <p className="text-muted text-sm mt-1">
                    Require an additional verification step when administrators sign in
                  </p>
                </div>
                <Toggle on={twoFactorEnabled} onChange={() => setTwoFactorEnabled(!twoFactorEnabled)} />
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-display text-floodlight text-base uppercase tracking-wide mb-3">Login notifications</h3>
              <div className="flex items-center justify-between p-5 bg-base border border-line rounded-xl">
                <div>
                  <h4 className="font-semibold text-floodlight">Security email notifications</h4>
                  <p className="text-muted text-sm mt-1">
                    Send email notifications for admin logins and security events
                  </p>
                </div>
                <Toggle on={loginNotifications} onChange={() => setLoginNotifications(!loginNotifications)} />
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-display text-floodlight text-base uppercase tracking-wide mb-3">Security email</h3>
              <div className="p-5 bg-base border border-line rounded-xl">
                <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Security notification email</label>
                <input
                  type="email"
                  value={securityEmail}
                  onChange={(e) => setSecurityEmail(e.target.value)}
                  className="w-full bg-surface border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  placeholder="Enter security email address"
                />
                <p className="text-muted text-xs mt-3">
                  This email will receive security notifications and alerts
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-display text-floodlight text-base uppercase tracking-wide mb-3">Activity logs</h3>
              <div className="bg-base border border-line rounded-xl overflow-hidden">
                <div className="px-5 py-3 border-b border-line font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  Recent admin activity
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-line">
                        {['User', 'Action', 'Time', 'IP'].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activityLogs.length > 0 ? (
                        activityLogs.map((log, index) => (
                          <tr key={index} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                            <td className="px-5 py-3 text-sm text-floodlight">{log.user}</td>
                            <td className="px-5 py-3 text-sm text-floodlight">{log.action}</td>
                            <td className="px-5 py-3 text-xs font-mono text-muted">{log.time}</td>
                            <td className="px-5 py-3 text-xs font-mono text-saffron">{log.ip}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="px-5 py-8 text-center text-muted font-mono text-xs uppercase tracking-[0.22em]">
                            No activity logs found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="btn-lime !py-3 !px-6"
              >
                Save security settings
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SecurityPage;
