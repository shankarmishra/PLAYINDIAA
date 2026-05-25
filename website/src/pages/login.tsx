import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Validate inputs before sending
    if (!email.trim()) {
      setError('Please enter your email address');
      setLoading(false);
      return;
    }
    
    if (!password) {
      setError('Please enter your password');
      setLoading(false);
      return;
    }
    
    try {
      let response;
      let data;
      
      try {
        response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password: password,
          }),
        });
        
        // Try to parse JSON response
        try {
          const text = await response.text();
          if (!text) {
            throw new Error('Empty response from server. Please check if the backend server is running.');
          }
          data = JSON.parse(text);
        } catch (parseError) {
          console.error('Failed to parse login response:', parseError);
          throw new Error('Invalid response from server. Please check if the backend server is running.');
        }
      } catch (fetchError) {
        // Network error - backend server is not reachable
        console.error('Login network error:', fetchError);
        setError('Cannot connect to server. Please ensure the backend server is running and try again.');
        setLoading(false);
        return;
      }
      
      // Log response for debugging
      console.log('Login response:', {
        status: response.status,
        success: data.success,
        message: data.message
      });
      
      // Handle pending approval - backend returns 403 with message
      if (response.status === 403 && data.message && data.message.includes('pending approval')) {
        // Store email in localStorage so status page can show it
        localStorage.setItem('pendingUserEmail', email.trim());
        // Try to get user data from response if available
        if (data.user) {
          localStorage.setItem('pendingUserData', JSON.stringify(data.user));
        }
        router.push('/registration-status?status=pending');
        return;
      }
      
      if (!response.ok) {
        // Provide more helpful error messages
        let errorMessage = data.message || 'Login failed';
        
        // Log the error for debugging
        console.error('Login error:', {
          status: response.status,
          message: errorMessage,
          data: data
        });
        
        // If it's an invalid credentials error, provide helpful hints
        if (errorMessage.toLowerCase().includes('invalid credentials') || response.status === 401) {
          errorMessage = 'Invalid email or password. Please check your credentials and try again.';
          
          // Provide additional help for common issues
          if (email.includes('@')) {
            errorMessage += ' Make sure you are using the correct email address and password.';
          }
        }
        
        // If it's a network/server error
        if (response.status === 503 || response.status === 500) {
          errorMessage = 'Unable to connect to server. Please check your internet connection and try again.';
        }
        
        // If account is pending approval
        if (response.status === 403 && errorMessage.toLowerCase().includes('pending')) {
          errorMessage = 'Your account is pending approval. Please wait for admin approval.';
        }
        
        throw new Error(errorMessage);
      }
      
      // Store the token and user info in localStorage
      if (data.token) {
        localStorage.setItem('userToken', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      // Check if user is pending (coach, seller, delivery) - backend already blocks login, but double-check
      const userRole = data.user?.role;
      const userStatus = data.user?.status;
      
      // If user is coach, seller, or delivery and status is pending, redirect to status page
      if ((userRole === 'coach' || userRole === 'seller' || userRole === 'delivery') && userStatus === 'pending') {
        router.push('/registration-status?status=pending');
        return;
      }
      
      // If user is rejected, redirect to status page
      if (userStatus === 'rejected') {
        router.push('/registration-status?status=rejected');
        return;
      }
      
      // Redirect based on user role (only if approved/active)
      switch(userRole) {
        case 'coach':
          router.push('/coach');
          break;
        case 'seller':
          router.push('/store');
          break;
        case 'delivery':
          router.push('/delivery');
          break;
        case 'admin':
          router.push('/admin');
          break;
        default:
          // Default to player dashboard
          router.push('/');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during login');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-base text-floodlight overflow-hidden">
      <Head>
        <title>Sign in — PlayIndia</title>
        <meta name="description" content="Sign in to PlayIndia as player, coach, store, or delivery partner" />
      </Head>

      {/* Football stadium photograph backdrop */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2400&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-base/85 via-base/95 to-base" />
      </div>
      <div className="floodlight absolute inset-0" aria-hidden="true" />
      <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* ── Left: brand panel ───────────────────────────────────────── */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="chip mb-8">
            <span className="chip-dot" />
            Back on the network
          </div>
          <h1 className="display-tight text-floodlight text-5xl lg:text-6xl leading-[0.9]">
            Welcome
            <br />
            back to the
            <br />
            <span className="text-saffron">floodlights.</span>
          </h1>
          <p className="mt-6 text-floodlight/70 text-lg leading-relaxed max-w-md">
            Sign in to your PlayIndia account. The same email gets you onto the player, coach, store or delivery rail — we route you to the right place.
          </p>

          {/* Mini scoreboard, just for vibe */}
          <div className="mt-10 grid grid-cols-3 gap-2 max-w-md">
            {[
              { v: '47K', l: 'Players online' },
              { v: '1.9K', l: 'Coaches active' },
              { v: '134', l: 'Cities live' },
            ].map((s) => (
              <div key={s.l} className="rounded-md border border-line bg-surface px-3 py-3">
                <div className="font-display tnum text-floodlight text-2xl leading-none">{s.v}</div>
                <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.18em] text-muted">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: form card ────────────────────────────────────────── */}
        <div className="lg:col-span-6">
          <div className="relative card p-7 lg:p-10 max-w-md lg:ml-auto">
            <div className="flex items-center justify-between mb-7">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ sign-in</div>
                <h2 className="mt-2 font-display text-floodlight text-3xl">Step onto the pitch</h2>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-4 py-3 text-sm text-floodlight"
              >
                <svg viewBox="0 0 20 20" className="w-5 h-5 mt-0.5 flex-shrink-0 text-saffron" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.7 7.3a1 1 0 00-1.4 1.4L8.6 10l-1.3 1.3a1 1 0 101.4 1.4L10 11.4l1.3 1.3a1 1 0 001.4-1.4L11.4 10l1.3-1.3a1 1 0 00-1.4-1.4L10 8.6 8.7 7.3z" clipRule="evenodd" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <Field
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
              />

              <div>
                <label htmlFor="password" className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted">Password</span>
                  <Link href="/forgot-password" className="text-[11px] font-mono uppercase tracking-[0.18em] text-saffron hover:underline">
                    Forgot?
                  </Link>
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={passwordVisible ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 pr-12 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                    aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-3 flex items-center text-muted hover:text-saffron transition-colors"
                  >
                    {passwordVisible ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12C3.7 7.9 7.5 5 12 5s8.3 2.9 9.5 7c-1.2 4.1-5 7-9.5 7s-8.3-2.9-9.5-7z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.9 18.8A10 10 0 0112 19c-4.5 0-8.3-2.9-9.5-7a10 10 0 011.6-3M9.9 9.9a3 3 0 114.2 4.2M9.9 9.9l4.2 4.2M9.9 9.9 6.6 6.6m7.5 7.5 3.3 3.3M3 3l3.6 3.6m0 0A10 10 0 0112 5c4.5 0 8.3 2.9 9.5 7a10 10 0 01-4.1 5.4M3 3l18 18" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-sm text-floodlight/80 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="appearance-none w-4 h-4 rounded border border-line bg-base checked:bg-saffron checked:border-saffron transition"
                />
                Stay signed in on this device
              </label>

              <button
                type="submit"
                disabled={loading}
                className="btn-lime w-full justify-center !py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-30" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z" />
                    </svg>
                    Stepping in…
                  </>
                ) : (
                  <>
                    Sign in
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-line">
              <p className="text-sm text-muted">
                New here?{' '}
                <Link href="/register" className="text-saffron hover:underline">
                  Pick your role and join →
                </Link>
              </p>
              <p className="mt-2 text-sm text-muted">
                Platform admin?{' '}
                <Link href="/admin/login" className="text-saffron hover:underline">
                  Sign in to the admin console →
                </Link>
              </p>
            </div>
          </div>

          {/* Demo accounts card — click to autofill */}
          <DemoAccountsCard onPick={(e, p) => { setEmail(e); setPassword(p); }} />
        </div>
      </div>
    </div>
  );
};

const Field: React.FC<{
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}> = ({ id, label, type = 'text', autoComplete, value, onChange, placeholder }) => (
  <div>
    <label htmlFor={id} className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
      {label}
    </label>
    <input
      id={id}
      name={id}
      type={type}
      autoComplete={autoComplete}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      placeholder={placeholder}
      className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
    />
  </div>
);

// Demo credentials shown on the login card so anyone can try every role
// without needing to register. Seed uses one shared password for all roles
// so we keep the same password literal across cards.
const DEMO_ACCOUNTS = [
  { role: 'Player',   email: 'aarav@playindia.com',   password: 'Player@2026', panel: '/player/profile' },
  { role: 'Coach',    email: 'ravi@playindia.com',    password: 'Player@2026', panel: '/coach' },
  { role: 'Store',    email: 'bandra@playindia.com',  password: 'Player@2026', panel: '/store' },
  { role: 'Delivery', email: 'kabir@playindia.com',   password: 'Player@2026', panel: '/delivery' },
];

const DemoAccountsCard: React.FC<{ onPick: (email: string, password: string) => void }> = ({ onPick }) => (
  <div className="mt-6 card p-5 max-w-md lg:ml-auto">
    <div className="flex items-center justify-between mb-4">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ demo accounts</div>
        <h3 className="mt-1 font-display text-floodlight text-sm uppercase tracking-wide">Try every panel</h3>
      </div>
      <span className="font-mono text-[10px] text-muted uppercase tracking-wider px-2 py-0.5 border border-line rounded-full">
        click to fill
      </span>
    </div>
    <div className="space-y-1.5">
      {DEMO_ACCOUNTS.map((a) => (
        <button
          key={a.role}
          type="button"
          onClick={() => onPick(a.email, a.password)}
          className="w-full grid grid-cols-[60px_1fr_auto] items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-base transition-colors text-left group"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-saffron">
            {a.role}
          </span>
          <span className="font-mono text-xs text-floodlight truncate">
            {a.email}
            <span className="text-muted"> · {a.password}</span>
          </span>
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-muted group-hover:text-saffron transition-colors" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </button>
      ))}
    </div>
    <div className="mt-3 pt-3 border-t border-line text-[10px] font-mono uppercase tracking-[0.18em] text-muted">
      Admin? Use <span className="text-floodlight">admin@playindia.com / Admin@2026</span> on the <Link href="/admin/login" className="text-saffron hover:underline">admin console →</Link>
    </div>
  </div>
);

export default Login;