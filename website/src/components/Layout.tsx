import React, { ReactNode, useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  showNav?: boolean;
}

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/find-players', label: 'Players', highlight: true },
  { href: '/coaches', label: 'Coaches' },
  { href: '/venues', label: 'Venues' },
  { href: '/tournaments', label: 'Tournaments' },
  { href: '/features', label: 'Features' },
  { href: '/about', label: 'About' },
];

// Ticker copy — scoreboard-style headlines that scroll across the top bar.
const TICKER = [
  { tag: 'LIVE', text: 'Mumbai Premier T20 — Knockout Quarters · Wed 7:30PM' },
  { tag: '+12', text: 'New coaches verified this week across Bengaluru, Pune, Delhi' },
  { tag: '₹', text: 'Wallet on-ramp · UPI · Net Banking · Cards · Cash-on-Pitch' },
  { tag: 'OPEN', text: 'PlayPoints booking · 1,400+ pitches & courts nationwide' },
  { tag: 'NEW', text: 'Coach academy mode is live — batches, attendance, parent view' },
];

// Reusable PlayIndia brand mark — saffron rounded shield with stylised PI
// monogram, cricket-bat tick across the I. Used in header + footer.
export const BrandMark: React.FC<{ size?: number; className?: string }> = ({ size = 36, className = '' }) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    className={className}
    aria-label="PlayIndia logo"
    role="img"
  >
    <defs>
      <linearGradient id="pi-shield" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff7a3f" />
        <stop offset="1" stopColor="#ea4f15" />
      </linearGradient>
    </defs>
    {/* Rounded shield */}
    <path d="M24 2 L40 6 L40 26 C40 36 32 44 24 46 C16 44 8 36 8 26 L8 6 Z" fill="url(#pi-shield)" />
    {/* P letter */}
    <path d="M16 14 L16 34 M16 14 L24 14 C27 14 28.5 16 28.5 18.5 C28.5 21 27 23 24 23 L16 23"
      stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    {/* I letter */}
    <path d="M33 14 L33 34" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    {/* Cricket-bat tick across the I */}
    <path d="M30 32 L36 38" stroke="#caff33" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="36.3" cy="38.3" r="1.6" fill="#caff33" />
  </svg>
);

const Layout: React.FC<LayoutProps> = ({
  children,
  title = 'PlayIndia — A floodlit sports network for every player, coach & store',
  description = 'PlayIndia connects players, coaches, sports stores and delivery partners across the country. Find a coach, book a pitch, run a tournament, sell your kit.',
  showNav = true,
}) => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<{ name?: string; email?: string; role?: string } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Read auth state from localStorage; re-read on route change
  useEffect(() => {
    try {
      const token = localStorage.getItem('userToken') || localStorage.getItem('adminToken');
      const raw = localStorage.getItem('user') || localStorage.getItem('admin');
      if (token && raw) {
        const u = JSON.parse(raw);
        setUser({ name: u.name, email: u.email, role: u.role });
      } else {
        setUser(null);
      }
    } catch { setUser(null); }
  }, [router.pathname]);

  const handleSignOut = () => {
    try {
      localStorage.removeItem('userToken');
      localStorage.removeItem('user');
      localStorage.removeItem('userType');
      localStorage.removeItem('adminToken');
      localStorage.removeItem('admin');
    } catch { /* ignore */ }
    setUser(null);
    setMenuOpen(false);
    router.push('/login');
  };

  const panelHref = (() => {
    const role = user?.role;
    if (role === 'coach')    return '/coach';
    if (role === 'seller')   return '/store';
    if (role === 'delivery') return '/delivery';
    if (role === 'admin')    return '/admin';
    return '/player/profile';
  })();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [router.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-base">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0a0e1a" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {showNav && (
        <>
          {/* Marquee ticker — fixed at very top */}
          <div className="bg-saffron text-base overflow-hidden border-b border-base/10">
            <div className="marquee-track py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] whitespace-nowrap">
              {[...TICKER, ...TICKER, ...TICKER].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-2 px-6">
                  <span className="inline-block px-1.5 py-px bg-base text-saffron font-display text-[10px]">
                    {item.tag}
                  </span>
                  <span>{item.text}</span>
                  <span className="opacity-40">/</span>
                </span>
              ))}
            </div>
          </div>

          {/* Sticky header */}
          <header
            className={`sticky top-0 z-40 transition-all duration-300 ${
              scrolled
                ? 'bg-base/85 backdrop-blur-md border-b border-line'
                : 'bg-transparent border-b border-transparent'
            }`}
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between px-5 lg:px-8 h-16">
              <Link href="/" className="flex items-center gap-2.5 group">
                <BrandMark size={36} className="transition-transform group-hover:rotate-[-4deg]" />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-floodlight text-[15px] tracking-tight">PLAYINDIA</span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-muted mt-0.5">FROM THE FIELD</span>
                </span>
              </Link>

              <nav className="hidden lg:flex items-center gap-1">
                {NAV.map((item) => {
                  const active = router.pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`relative px-3 py-2 text-sm transition-colors inline-flex items-center gap-1.5 ${
                        active ? 'text-saffron' : 'text-floodlight hover:text-saffron'
                      }`}
                    >
                      {item.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" aria-hidden="true" />
                      )}
                      {item.label}
                      {active && (
                        <span className="absolute left-3 right-3 -bottom-px h-px bg-saffron" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden lg:flex items-center gap-2">
                {user ? (
                  <>
                    <Link href="/player/notifications" className="relative inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface text-floodlight transition-colors" aria-label="Notifications">
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
                      </svg>
                      <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-saffron animate-pulse" />
                    </Link>
                    <div className="relative">
                      <button
                        onClick={() => setMenuOpen((v) => !v)}
                        className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full hover:bg-surface border border-line transition-colors"
                      >
                        <img
                          src={`https://api.dicebear.com/9.x/personas/svg?seed=${encodeURIComponent(user.name || user.email || 'user')}&backgroundColor=ffffff`}
                          alt=""
                          className="w-7 h-7 rounded-full bg-white"
                        />
                        <span className="text-sm text-floodlight max-w-[100px] truncate">{(user.name || 'You').split(' ')[0]}</span>
                        <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 text-muted transition-transform ${menuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                      {menuOpen && (
                        <>
                          <div className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} aria-hidden="true" />
                          <div className="absolute right-0 mt-2 w-64 z-40 rounded-2xl border border-line bg-surface shadow-2xl py-1.5 overflow-hidden">
                            <div className="px-4 py-3 border-b border-line">
                              <div className="text-sm font-medium text-floodlight truncate">{user.name || 'You'}</div>
                              <div className="text-xs text-muted truncate">{user.email}</div>
                              <div className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-saffron px-2 py-0.5 border border-saffron/40 rounded-full">
                                {user.role || 'user'}
                              </div>
                            </div>
                            <Link href={panelHref} className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">
                              Go to my panel
                            </Link>
                            <Link href="/player/profile" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">My profile</Link>
                            <Link href="/player/wallet" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">Wallet</Link>
                            <Link href="/player/notifications" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">Notifications</Link>
                            <Link href="/player/chat" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">Messages</Link>
                            <Link href="/player/settings" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">Settings</Link>
                            <div className="h-px bg-line my-1" />
                            <button onClick={handleSignOut} className="block w-full text-left px-4 py-2.5 text-sm text-saffron hover:bg-base">
                              Sign out
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="text-sm text-floodlight hover:text-saffron px-3 py-2 transition-colors">
                      Sign in
                    </Link>
                    <Link href="/register" className="btn-lime !py-2.5 !px-4 text-xs">
                      Join the league
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </Link>
                  </>
                )}
              </div>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-line text-floodlight"
                aria-label="Menu"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                  {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
              </button>
            </div>

            {/* Mobile drawer */}
            {mobileOpen && (
              <div className="lg:hidden border-t border-line bg-base/95 backdrop-blur-md">
                <div className="px-5 py-4 flex flex-col gap-1">
                  {NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-3 py-3 rounded-md text-sm inline-flex items-center gap-2 ${
                        router.pathname === item.href
                          ? 'text-saffron bg-saffron/5'
                          : 'text-floodlight hover:bg-surface'
                      }`}
                    >
                      {item.highlight && <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />}
                      {item.label}
                    </Link>
                  ))}
                  <div className="h-px bg-line my-2" />
                  {user ? (
                    <>
                      <div className="px-3 py-2 mb-2 flex items-center gap-3 rounded-md bg-surface">
                        <img src={`https://api.dicebear.com/9.x/personas/svg?seed=${encodeURIComponent(user.name || 'user')}&backgroundColor=ffffff`} alt="" className="w-9 h-9 rounded-full bg-white" />
                        <div className="min-w-0">
                          <div className="text-sm text-floodlight truncate">{user.name}</div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-saffron">{user.role}</div>
                        </div>
                      </div>
                      <Link href={panelHref} className="px-3 py-3 rounded-md text-sm text-floodlight hover:bg-surface">My panel</Link>
                      <Link href="/player/profile" className="px-3 py-3 rounded-md text-sm text-floodlight hover:bg-surface">Profile</Link>
                      <Link href="/player/wallet" className="px-3 py-3 rounded-md text-sm text-floodlight hover:bg-surface">Wallet</Link>
                      <Link href="/player/notifications" className="px-3 py-3 rounded-md text-sm text-floodlight hover:bg-surface">Notifications</Link>
                      <Link href="/player/chat" className="px-3 py-3 rounded-md text-sm text-floodlight hover:bg-surface">Messages</Link>
                      <Link href="/player/settings" className="px-3 py-3 rounded-md text-sm text-floodlight hover:bg-surface">Settings</Link>
                      <button onClick={handleSignOut} className="text-left px-3 py-3 rounded-md text-sm text-saffron hover:bg-surface">Sign out</button>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="px-3 py-3 rounded-md text-sm text-floodlight">
                        Sign in
                      </Link>
                      <Link href="/register" className="btn-lime !w-full justify-center mt-2">
                        Join the league
                      </Link>
                    </>
                  )}
                </div>
              </div>
            )}
          </header>
        </>
      )}

      <main className="flex-grow">{children}</main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="relative bg-base border-t border-line overflow-hidden">
        <div className="pitch-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative">
          {/* Massive wordmark */}
          <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-10">
            <div className="display text-floodlight text-[18vw] lg:text-[12rem] leading-none opacity-[0.08] select-none">
              PLAYINDIA
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-5 lg:px-8 pb-12">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 -mt-20 relative">
              <div className="col-span-2">
                <h3 className="font-display text-floodlight text-2xl mb-3">
                  Game on,
                  <br />
                  <span className="text-saffron">India.</span>
                </h3>
                <p className="text-muted text-sm leading-relaxed max-w-xs">
                  One floodlit network for every player, coach, store and delivery partner — booking, gear, tournaments, payouts.
                </p>
                <div className="mt-5 flex items-center gap-3 text-muted text-xs font-mono uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-pitch animate-pulse" />
                    All systems operational
                  </span>
                </div>
              </div>

              <FooterCol title="Network" links={[
                { href: '/features', label: 'Features' },
                { href: '/how-it-works', label: 'How it works' },
                { href: '/about', label: 'About' },
                { href: '/partner', label: 'Partner with us' },
                { href: '/3d-experience', label: '3D experience' },
              ]} />
              <FooterCol title="Players" links={[
                { href: '/register/player', label: 'Join as player' },
                { href: '/login', label: 'Sign in' },
                { href: '/player/tournaments', label: 'Tournaments' },
                { href: '/player/equipment', label: 'Buy gear' },
                { href: '/player/fitness', label: 'Fitness' },
              ]} />
              <FooterCol title="Partners" links={[
                { href: '/register/coach', label: 'Coach onboarding' },
                { href: '/register/store', label: 'Store onboarding' },
                { href: '/register/delivery', label: 'Delivery onboarding' },
                { href: '/support', label: 'Support' },
                { href: '/help', label: 'Help centre' },
              ]} />
            </div>

            <div className="mt-14 pt-6 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <p className="text-muted text-xs font-mono uppercase tracking-[0.16em]">
                © {new Date().getFullYear()} PlayIndia · Made in India · Built for the field
              </p>
              <div className="flex items-center gap-5 text-xs">
                <Link href="/privacy" className="text-muted hover:text-saffron transition-colors">Privacy</Link>
                <Link href="/terms" className="text-muted hover:text-saffron transition-colors">Terms</Link>
                <Link href="/refund-policy" className="text-muted hover:text-saffron transition-colors">Refunds</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FooterCol: React.FC<{ title: string; links: { href: string; label: string }[] }> = ({ title, links }) => (
  <div>
    <h4 className="text-[10px] font-mono uppercase tracking-[0.22em] text-saffron mb-4">{title}</h4>
    <ul className="space-y-2.5">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="text-floodlight text-sm hover:text-saffron transition-colors">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default Layout;
