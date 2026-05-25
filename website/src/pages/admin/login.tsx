import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { BACKEND_API_URL } from '../../config/constants';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const backendUrl = BACKEND_API_URL;
      const apiUrl = `${backendUrl}/api/auth/admin/login`;
      
      let response;
      try {
        response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password,
          }),
        });
      } catch (fetchError) {
        // Network error - backend server is not reachable
        throw new Error(
          `Cannot connect to backend server at ${backendUrl}. ` +
          `Please make sure the backend server is running on port 5000. ` +
          `Error: ${fetchError instanceof Error ? fetchError.message : 'Network error'}`
        );
      }
      
      // Try to parse JSON response
      let data;
      try {
        const text = await response.text();
        if (!text) {
          throw new Error('Empty response from server');
        }
        data = JSON.parse(text);
      } catch (parseError) {
        throw new Error(
          `Invalid response from server. ` +
          `Please check if the backend is running and accessible at ${backendUrl}`
        );
      }
      
      if (!response.ok) {
        // Show more helpful error messages
        if (data.message === 'Invalid credentials') {
          throw new Error('Invalid email or password. Default credentials: admin@playindia.com / admin123');
        }
        throw new Error(data.message || 'Admin login failed');
      }
      
      // Store the token and admin info in localStorage
      if (data.token) {
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('admin', JSON.stringify(data.admin));
      }
      
      // Redirect to admin dashboard
      router.push('/admin');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred during admin login';
      setError(errorMessage);
      console.error('Admin login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-base text-floodlight flex items-center justify-center px-5 overflow-hidden">
      <Head>
        <title>Control room — PlayIndia Admin</title>
        <meta name="description" content="Admin sign-in for the PlayIndia platform" />
      </Head>

      <div className="floodlight absolute inset-0" aria-hidden="true" />
      <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

      {/* Diagonal sliver */}
      <div className="absolute top-0 right-0 w-1/2 h-2 bg-saffron" aria-hidden="true" />
      <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-saffron" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-saffron" aria-hidden="true" />

      <div className="relative max-w-md w-full">
        {/* Floating brand */}
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 chip mb-5" style={{ borderColor: 'var(--color-saffron)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
            Restricted area
          </div>
          <h1 className="display-tight text-floodlight text-5xl leading-[0.86]">
            Control
            <br />
            <span className="text-saffron">room.</span>
          </h1>
          <p className="mt-3 text-muted text-sm font-mono uppercase tracking-[0.18em]">PlayIndia / operator sign-in</p>
        </div>

        <div className="card p-7">
          {error && (
            <div role="alert" className="mb-5 flex gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-4 py-3 text-sm text-floodlight">
              <svg viewBox="0 0 20 20" className="w-5 h-5 mt-0.5 flex-shrink-0 text-saffron" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.7 7.3a1 1 0 00-1.4 1.4L8.6 10l-1.3 1.3a1 1 0 101.4 1.4L10 11.4l1.3 1.3a1 1 0 001.4-1.4L11.4 10l1.3-1.3a1 1 0 00-1.4-1.4L10 8.6 8.7 7.3z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                Operator email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@playindia.com"
                className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                Pass-key
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-saffron text-base font-display text-sm uppercase tracking-[0.04em] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-10px_rgba(255,107,53,0.6)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-30" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
                  </svg>
                  Authenticating
                </>
              ) : (
                <>
                  Enter the control room
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-line text-xs font-mono tracking-wider text-muted space-y-1.5">
            <div className="flex items-center justify-between">
              <span>Backend node</span>
              <span className="text-floodlight truncate ml-2">{BACKEND_API_URL.replace(/^https?:\/\//, '')}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Default access</span>
              <span className="text-floodlight">admin@playindia.com · admin123</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-muted">
          <Link href="/login" className="hover:text-saffron transition-colors">
            ← Player / coach login
          </Link>
          <span className="font-mono uppercase tracking-[0.18em]">Authorised personnel only</span>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

