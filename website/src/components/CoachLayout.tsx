import React, { ReactNode, useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { BrandMark } from './Layout';

const NAV: { href: string; label: string }[] = [
  { href: '/coach',             label: 'Dashboard' },
  { href: '/coach/bookings',    label: 'Bookings' },
  { href: '/coach/tournaments', label: 'Tournaments' },
  { href: '/coach/earnings',    label: 'Earnings' },
  { href: '/coach/3d-modules',  label: '3D modules' },
];

interface Props { children: ReactNode; title?: string; description?: string; }

const CoachLayout: React.FC<Props> = ({
  children,
  title = 'Coach panel — PlayIndia',
  description = 'Manage your coaching business on PlayIndia',
}) => {
  const router = useRouter();
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        setUser({ name: u.name, email: u.email });
      }
    } catch { /* ignore */ }
  }, [router.pathname]);

  const handleLogout = () => {
    try {
      localStorage.removeItem('userToken');
      localStorage.removeItem('user');
      localStorage.removeItem('userType');
    } catch { /* ignore */ }
    router.push('/login');
  };

  const isActive = (href: string) =>
    href === '/coach' ? router.pathname === '/coach' : router.pathname === href || router.pathname.startsWith(href + '/');

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Top role-strip */}
      <div className="bg-saffron text-base border-b border-saffron/20">
        <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-1 text-[10px] font-mono uppercase tracking-[0.22em] flex items-center justify-between">
          <span>● coach panel</span>
          <span className="hidden md:inline">Welcome back · {user?.name || 'coach'}</span>
        </div>
      </div>

      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b border-line bg-base/95 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-5 lg:px-8 h-16 flex items-center gap-6">
          <Link href="/coach" className="flex items-center gap-2.5">
            <BrandMark size={32} />
            <span className="flex flex-col leading-none">
              <span className="font-display text-floodlight text-[15px]">PLAYINDIA</span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-saffron mt-0.5">COACH PANEL</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 ml-4">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3.5 py-2 text-sm rounded-full transition-colors ${
                  isActive(l.href)
                    ? 'bg-floodlight text-saffron font-medium'
                    : 'text-floodlight hover:bg-surface'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Mobile nav — horizontal scroll */}
          <nav className="lg:hidden flex items-center gap-1.5 flex-1 overflow-x-auto -mx-1 px-1">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`flex-shrink-0 px-3 py-1.5 text-xs rounded-full transition-colors whitespace-nowrap ${
                  isActive(l.href) ? 'bg-floodlight text-saffron' : 'border border-line text-floodlight'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right — user menu */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/player/notifications" className="relative inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface text-floodlight" aria-label="Notifications">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
              </svg>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-saffron animate-pulse" />
            </Link>

            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full hover:bg-surface border border-line"
              >
                <img
                  src={`https://api.dicebear.com/9.x/personas/svg?seed=${encodeURIComponent(user?.name || 'coach')}&backgroundColor=ffffff`}
                  alt=""
                  className="w-7 h-7 rounded-full bg-white"
                />
                <span className="text-sm text-floodlight max-w-[100px] truncate">{(user?.name || 'Coach').split(' ')[0]}</span>
                <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 text-muted transition-transform ${menuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-60 z-40 rounded-2xl border border-line bg-surface shadow-2xl py-1.5">
                    <div className="px-4 py-3 border-b border-line">
                      <div className="text-sm text-floodlight truncate">{user?.name}</div>
                      <div className="text-xs text-muted truncate">{user?.email}</div>
                    </div>
                    <Link href="/coach" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">Dashboard</Link>
                    <Link href="/player/profile" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">My profile</Link>
                    <Link href="/player/settings" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">Settings</Link>
                    <Link href="/" className="block px-4 py-2.5 text-sm text-floodlight hover:bg-base">Visit public site</Link>
                    <div className="h-px bg-line my-1" />
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2.5 text-sm text-saffron hover:bg-base">Sign out</button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile logout */}
          <button onClick={handleLogout} className="md:hidden text-xs font-mono uppercase tracking-wide text-saffron">
            Sign out
          </button>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
};

export default CoachLayout;
