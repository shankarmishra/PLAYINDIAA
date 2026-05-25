import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ApiService } from '../utils/api';
import { BACKEND_API_URL } from '../config/constants';

interface UserStatus {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: string;
  status: 'pending' | 'active' | 'inactive' | 'suspended' | 'rejected';
  profileComplete: boolean;
  createdAt: string;
  roleData?: any;
}

const RegistrationStatusPage = () => {
  const router = useRouter();
  const [userStatus, setUserStatus] = useState<UserStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchEmail, setSearchEmail] = useState('');
  const [searching, setSearching] = useState(false);

  // Fetch user status on component mount
  useEffect(() => {
    const fetchUserStatus = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
        const pendingEmail = typeof window !== 'undefined' ? localStorage.getItem('pendingUserEmail') : null;
        const storedUser = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
        const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
        const statusParam = urlParams?.get('status');

        // If user has pending email from login attempt, try to get user data
        if (pendingEmail && statusParam === 'pending') {
          const pendingUserData = typeof window !== 'undefined' ? localStorage.getItem('pendingUserData') : null;

          if (pendingUserData) {
            try {
              const userData = JSON.parse(pendingUserData);
              setUserStatus({
                id: userData.id || userData._id || '',
                name: userData.name || 'User',
                email: userData.email || pendingEmail,
                mobile: userData.mobile || '',
                role: userData.role || 'pending',
                status: userData.status || 'pending',
                profileComplete: userData.profileComplete || false,
                createdAt: userData.createdAt || new Date().toISOString(),
                roleData: userData.roleData || null,
              });
              setLoading(false);
              return;
            } catch (e) {
              console.error('Error parsing pending user data:', e);
            }
          }

          if (storedUser) {
            try {
              const userData = JSON.parse(storedUser);
              setUserStatus({
                id: userData.id || userData._id || '',
                name: userData.name || 'User',
                email: userData.email || pendingEmail,
                mobile: userData.mobile || '',
                role: userData.role || 'pending',
                status: userData.status || 'pending',
                profileComplete: userData.profileComplete || false,
                createdAt: userData.createdAt || new Date().toISOString(),
                roleData: userData.roleData || null,
              });
              setLoading(false);
              return;
            } catch (e) {
              console.error('Error parsing stored user:', e);
            }
          }

          setUserStatus({
            id: '',
            name: 'User',
            email: pendingEmail,
            mobile: '',
            role: 'pending',
            status: 'pending',
            profileComplete: false,
            createdAt: new Date().toISOString(),
            roleData: null,
          });
          setLoading(false);
          return;
        }

        if (token) {
          try {
            const response: any = await ApiService.auth.me();
            if (response.data && response.data.success && response.data.user) {
              const user = response.data.user;
              setUserStatus({
                id: user.id || user._id || '',
                name: user.name || 'User',
                email: user.email || '',
                mobile: user.mobile || '',
                role: user.role || 'user',
                status: user.status || 'pending',
                profileComplete: user.profileComplete || false,
                createdAt: user.createdAt || new Date().toISOString(),
                roleData: user.roleData || null,
              });
            }
          } catch (err: any) {
            console.error('Error fetching user status:', err);
            if (err.response?.status === 401) {
              if (typeof window !== 'undefined') {
                localStorage.removeItem('userToken');
                localStorage.removeItem('user');
              }
            } else if (err.response?.status === 429 || err.isRateLimit) {
              setError(err.message || 'Too many requests, please try again later. Please wait a moment and refresh the page.');
            } else {
              setError('Failed to load registration status');
            }
          }
        }
      } catch (err: any) {
        console.error('Error in fetchUserStatus:', err);
        setError('Failed to load registration status');
      } finally {
        setLoading(false);
      }
    };

    fetchUserStatus();

    const refreshInterval = setInterval(() => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
      if (token && userStatus?.status === 'pending') {
        fetchUserStatus();
      }
    }, 60000);

    return () => clearInterval(refreshInterval);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchEmail.trim()) {
      setError('Please enter an email address');
      return;
    }

    setSearching(true);
    setError(null);

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;

      if (token) {
        try {
          const response: any = await ApiService.auth.me();
          if (response.data && response.data.success && response.data.user) {
            const user = response.data.user;
            if (user.email && user.email.toLowerCase() === searchEmail.toLowerCase().trim()) {
              setUserStatus({
                id: user.id || user._id || '',
                name: user.name || 'User',
                email: user.email || searchEmail,
                mobile: user.mobile || '',
                role: user.role || 'user',
                status: user.status || 'pending',
                profileComplete: user.profileComplete || false,
                createdAt: user.createdAt || new Date().toISOString(),
                roleData: user.roleData || null,
              });
              setSearching(false);
              return;
            }
          }
        } catch (err: any) {
          console.error('Error fetching user:', err);
          if (err.response?.status === 429 || err.isRateLimit) {
            setError(err.message || 'Too many requests, please try again later.');
            setSearching(false);
            return;
          }
        }

        setError('No registration found with this email. Make sure you’re logged in with the right account.');
      } else {
        setError('Please log in first to check your registration status.');
      }
    } catch (err: any) {
      console.error('Search error:', err);
      setError(err.response?.data?.message || 'Failed to search registration status');
    } finally {
      setSearching(false);
    }
  };

  const handleRefresh = () => {
    setLoading(true);
    (async () => {
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
        if (token) {
          const response: any = await ApiService.auth.me();
          if (response.data && response.data.success && response.data.user) {
            const user = response.data.user;
            setUserStatus({
              id: user.id || user._id || '',
              name: user.name || 'User',
              email: user.email || '',
              mobile: user.mobile || '',
              role: user.role || 'user',
              status: user.status || 'pending',
              profileComplete: user.profileComplete || false,
              createdAt: user.createdAt || new Date().toISOString(),
              roleData: user.roleData || null,
            });
          }
        }
      } catch (err: any) {
        console.error('Error refreshing status:', err);
        if (err.response?.status === 429 || err.isRateLimit) {
          setError(err.message || 'Too many requests, please try again later.');
        }
      } finally {
        setLoading(false);
      }
    })();
  };

  // Status presentation helpers, redesigned with STADIUM accents
  const statusMeta = (status: string) => {
    switch (status) {
      case 'active':
        return { label: 'Approved', tone: 'lime' as const, headline: 'You’re in. Step on the pitch.' };
      case 'pending':
        return { label: 'Under review', tone: 'saffron' as const, headline: 'Hold tight — review in progress.' };
      case 'rejected':
        return { label: 'Rejected', tone: 'saffron' as const, headline: 'Couldn’t clear it. Read on for next steps.' };
      case 'suspended':
        return { label: 'Suspended', tone: 'saffron' as const, headline: 'Account on pause — see email for context.' };
      case 'inactive':
        return { label: 'Inactive', tone: 'muted' as const, headline: 'Not active yet. Resubmit to revive.' };
      default:
        return { label: status, tone: 'muted' as const, headline: 'Status unavailable.' };
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'user': return 'Player';
      case 'coach': return 'Coach';
      case 'seller': return 'Store owner';
      case 'delivery': return 'Delivery partner';
      default: return role.charAt(0).toUpperCase() + role.slice(1);
    }
  };

  const progressSteps = (status: string) => [
    { label: 'Submitted', completed: true, active: false },
    { label: 'Under review', completed: status === 'active' || status === 'rejected', active: status === 'pending' },
    { label: 'Approved', completed: status === 'active', active: false },
  ];

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Registration status — PlayIndia</title>
        <meta name="description" content="Track your PlayIndia coach, store or delivery partner registration. Real-time status, auto-refresh." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Auto-refreshes every 60s
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              Where’s
              <br />
              <span className="text-saffron">my</span>
              <br />
              application?
            </h1>
            <p className="lg:col-span-4 text-floodlight/80 text-lg leading-relaxed">
              Coaches, stores and delivery partners — see exactly which stage you’re at. Every change here is mirrored in your inbox.
            </p>
          </div>
        </div>
      </section>

      {/* ── Tracker ───────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-14 lg:py-20">

          {/* Email lookup — only when no userStatus yet */}
          {!userStatus && !loading && (
            <div className="card p-7 lg:p-10 mb-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ lookup</div>
              <h2 className="font-display text-floodlight text-3xl mb-2">Track an application</h2>
              <p className="text-floodlight/70 text-sm mb-6">
                Drop the email you registered with — or just{' '}
                <Link href="/login" className="text-saffron hover:underline">log in</Link>{' '}
                to see your status automatically.
              </p>
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  placeholder="you@playindia.com"
                  className="flex-1 rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
                />
                <button type="submit" disabled={searching} className="btn-lime !py-3.5 justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                  {searching ? 'Looking…' : 'Track status'}
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </form>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="card p-5 mb-6 border-saffron/40" style={{ borderColor: 'rgba(255,107,53,0.4)' }}>
              <div className="flex items-start gap-3">
                <span className="mt-1 w-2 h-2 rounded-full bg-saffron animate-pulse shrink-0" />
                <div className="flex-1">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-1">/ error</div>
                  <p className="text-floodlight/85 text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="card p-12 text-center">
              <div className="inline-block w-10 h-10 border-2 border-line border-t-saffron rounded-full animate-spin" />
              <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ syncing with the network</div>
            </div>
          )}

          {/* Status card */}
          {userStatus && !loading && (() => {
            const meta = statusMeta(userStatus.status);
            const accentColor = meta.tone === 'lime' ? 'var(--color-lime)' : meta.tone === 'saffron' ? 'var(--color-saffron)' : 'var(--color-muted)';
            return (
              <div className="card p-7 lg:p-10 relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: accentColor }} />

                {/* Header */}
                <div className="grid md:grid-cols-12 gap-6 items-start mb-8">
                  <div className="md:col-span-7">
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-2">
                      / {getRoleLabel(userStatus.role)} · application #{(userStatus.id || 'PI-NEW').slice(-6).toUpperCase()}
                    </div>
                    <h2 className="font-display text-floodlight text-4xl lg:text-5xl leading-[0.95]" style={{ color: meta.tone === 'muted' ? undefined : accentColor }}>
                      {meta.headline}
                    </h2>
                  </div>
                  <div className="md:col-span-5 md:text-right">
                    <span
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.22em] border"
                      style={{ background: `${accentColor}1f`, borderColor: `${accentColor}55`, color: accentColor }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accentColor }} />
                      {meta.label}
                    </span>
                    {userStatus.createdAt && (
                      <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                        submitted ·{' '}
                        {new Date(userStatus.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          timeZone: 'Asia/Kolkata',
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Identity strip */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-line border border-line rounded-xl overflow-hidden mb-8">
                  <Cell label="name" value={userStatus.name} />
                  <Cell label="email" value={userStatus.email || '—'} />
                  <Cell label="mobile" value={userStatus.mobile || '—'} />
                </div>

                {/* Progress */}
                <div className="mb-8">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-4">/ progress</div>
                  <div className="flex items-center">
                    {progressSteps(userStatus.status).map((step, idx, arr) => {
                      const dotBg = step.completed
                        ? 'var(--color-lime)'
                        : step.active
                        ? 'var(--color-saffron)'
                        : 'var(--color-line)';
                      const textColor = step.completed || step.active ? 'text-floodlight' : 'text-muted';
                      return (
                        <React.Fragment key={step.label}>
                          <div className="flex flex-col items-center">
                            <div
                              className="w-11 h-11 rounded-full flex items-center justify-center font-display tnum text-base"
                              style={{
                                background: dotBg,
                                color: step.completed || step.active ? 'var(--color-base)' : 'var(--color-floodlight)',
                                boxShadow: step.active ? '0 0 24px -4px var(--color-saffron)' : step.completed ? '0 0 18px -6px var(--color-lime)' : 'none',
                              }}
                            >
                              {step.completed ? '✓' : idx + 1}
                            </div>
                            <span className={`mt-2 font-mono text-[10px] uppercase tracking-[0.22em] ${textColor}`}>
                              {step.label}
                            </span>
                          </div>
                          {idx < arr.length - 1 && (
                            <div className="flex-1 h-px mx-3" style={{ background: step.completed ? 'var(--color-lime)' : 'var(--color-line)' }} />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Status-specific guidance */}
                {userStatus.status === 'pending' && (
                  <StatusBlock
                    tone="saffron"
                    title="Review in flight"
                    body="Our verification team is checking your documents and credentials. You’ll get a mail the moment status flips. We aim for 3-5 working days, often faster."
                    note="Auto-refreshes every 60 seconds while you’re here"
                  />
                )}
                {userStatus.status === 'active' && (
                  <StatusBlock
                    tone="lime"
                    title="Cleared. Welcome aboard."
                    body="Your account is live. Open the dashboard to set up your first listing, batch or route."
                    cta={{
                      label: 'Open dashboard',
                      href: `/${userStatus.role === 'user' ? '' : userStatus.role === 'seller' ? 'store' : userStatus.role}`,
                    }}
                  />
                )}
                {userStatus.status === 'rejected' && (
                  <StatusBlock
                    tone="saffron"
                    title="Couldn’t clear this round"
                    body="We sent the reason to your email. Most rejections are document quality — re-submit with a clearer scan and you’re usually approved within a day."
                    cta={{ label: 'Re-apply', href: '/register' }}
                  />
                )}

                {/* Role-specific extras */}
                {userStatus.roleData && Object.keys(userStatus.roleData).length > 0 && (
                  <div className="mt-8 pt-7 border-t border-line">
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-4">/ on file</div>
                    <div className="grid sm:grid-cols-2 gap-px bg-line border border-line rounded-xl overflow-hidden">
                      {userStatus.role === 'coach' && (
                        <>
                          {userStatus.roleData.experience?.years && (
                            <Cell label="experience" value={`${userStatus.roleData.experience.years} years`} />
                          )}
                          {userStatus.roleData.sports?.length > 0 && (
                            <Cell label="sports" value={Array.isArray(userStatus.roleData.sports) ? userStatus.roleData.sports.join(', ') : userStatus.roleData.sports} />
                          )}
                          <Cell label="kyc" value={userStatus.roleData.verified ? 'Verified' : 'Pending'} tone={userStatus.roleData.verified ? 'lime' : 'saffron'} />
                        </>
                      )}
                      {(userStatus.role === 'seller' || userStatus.role === 'store') && (
                        <>
                          {userStatus.roleData.storeName && <Cell label="store name" value={userStatus.roleData.storeName} />}
                          <Cell label="gst" value={userStatus.roleData.verified ? 'Verified' : 'Pending'} tone={userStatus.roleData.verified ? 'lime' : 'saffron'} />
                        </>
                      )}
                      {userStatus.role === 'delivery' && (
                        <>
                          {userStatus.roleData.vehicle?.type && <Cell label="vehicle" value={userStatus.roleData.vehicle.type} />}
                          <Cell label="rc + insurance" value={userStatus.roleData.verified ? 'Verified' : 'Pending'} tone={userStatus.roleData.verified ? 'lime' : 'saffron'} />
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Refresh */}
                <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    last sync ·{' '}
                    {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })} IST
                  </div>
                  <button
                    onClick={handleRefresh}
                    disabled={loading}
                    className="btn-ghost !py-2.5 !px-4 !text-xs disabled:opacity-50"
                  >
                    <svg viewBox="0 0 24 24" className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" />
                    </svg>
                    {loading ? 'Refreshing…' : 'Refresh now'}
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ── Status guide ──────────────────────────────────────────────── */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ what these statuses mean</div>
              <h2 className="display text-floodlight text-4xl lg:text-5xl leading-[0.95]">
                Three lights.
                <br />
                Plain English.
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            <GuideCard
              code="G1"
              tone="saffron"
              title="Pending"
              body="Your application is in the queue. KYC team reviews docs in the order they arrive. Most are decided in 3-5 working days."
            />
            <GuideCard
              code="G2"
              tone="lime"
              title="Approved"
              body="Cleared all checks. Your dashboard is open. Coaches can publish batches, stores can list inventory, delivery partners can go online."
            />
            <GuideCard
              code="G3"
              tone="saffron"
              title="Rejected"
              body="A check didn’t clear — usually document quality or mismatched details. The reason is in your email; re-apply once fixed."
            />
          </div>
        </div>
      </section>

      {/* ── Support CTA ──────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-5xl mx-auto px-5 lg:px-8 py-16 lg:py-20 grid md:grid-cols-2 gap-5">
          <Link href="/support" className="card p-7 lg:p-8 group">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ stuck</div>
            <h3 className="font-display text-floodlight text-2xl mb-2">Raise a ticket</h3>
            <p className="text-floodlight/70 text-sm leading-relaxed mb-4">
              If your status is wedged or the email never came, our verification desk can poke the queue.
            </p>
            <span className="inline-flex items-center gap-2 link-athletic text-saffron">
              Open support
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </Link>
          <Link href="/help" className="card p-7 lg:p-8 group">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ self-serve</div>
            <h3 className="font-display text-floodlight text-2xl mb-2">Browse the help centre</h3>
            <p className="text-floodlight/70 text-sm leading-relaxed mb-4">
              KYC re-submission, document formats, mobile number changes — 94 articles, indexed by role.
            </p>
            <span className="inline-flex items-center gap-2 link-athletic text-saffron">
              Open help centre
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};

const Cell: React.FC<{ label: string; value: string; tone?: 'lime' | 'saffron' }> = ({ label, value, tone }) => (
  <div className="bg-base p-4">
    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{label}</div>
    <div
      className="mt-1 text-floodlight text-sm break-words"
      style={tone ? { color: tone === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' } : undefined}
    >
      {value}
    </div>
  </div>
);

const StatusBlock: React.FC<{
  tone: 'lime' | 'saffron';
  title: string;
  body: string;
  note?: string;
  cta?: { label: string; href: string };
}> = ({ tone, title, body, note, cta }) => {
  const c = tone === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)';
  return (
    <div
      className="rounded-xl p-5 lg:p-6 border"
      style={{ background: `${c}10`, borderColor: `${c}40` }}
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] mb-2" style={{ color: c }}>
        / next
      </div>
      <h3 className="font-display text-floodlight text-xl mb-2">{title}</h3>
      <p className="text-floodlight/80 text-sm leading-relaxed">{body}</p>
      {note && <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{note}</div>}
      {cta && (
        <Link
          href={cta.href}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-display text-[13px] uppercase tracking-wider transition"
          style={{ background: c, color: 'var(--color-base)' }}
        >
          {cta.label}
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </Link>
      )}
    </div>
  );
};

const GuideCard: React.FC<{ code: string; tone: 'lime' | 'saffron'; title: string; body: string }> = ({ code, tone, title, body }) => {
  const c = tone === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)';
  return (
    <div className="bg-surface p-7 hover:bg-surface-2 transition-colors group">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{code}</span>
        <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: c }} />
      </div>
      <h3 className="mt-3 font-display text-2xl" style={{ color: c }}>{title}</h3>
      <p className="mt-3 text-floodlight/75 text-[15px] leading-relaxed">{body}</p>
    </div>
  );
};

export default RegistrationStatusPage;
