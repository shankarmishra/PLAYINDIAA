import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface AdminNavProps {
  adminInfo?: any;
  onLogout?: () => void;
}

const PRIMARY = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/approvals', label: 'Approvals' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/orders', label: 'Orders' },
  { href: '/admin/bookings', label: 'Bookings' },
  { href: '/admin/support', label: 'Support' },
];

const SECONDARY = [
  { href: '/admin/analytics', label: 'Analytics' },
  { href: '/admin/commissions', label: 'Commissions' },
  { href: '/admin/cms', label: 'CMS' },
  { href: '/admin/security', label: 'Security' },
  { href: '/admin/settings', label: 'Settings' },
  { href: '/admin/reports', label: 'Reports' },
];

const AdminNav: React.FC<AdminNavProps> = ({ adminInfo, onLogout }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const handleLogout = () => {
    if (onLogout) return onLogout();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('admin');
    }
    router.push('/admin/login');
  };

  const isActive = (href: string) =>
    href === '/admin' ? router.pathname === href : router.pathname === href || router.pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-40 bg-base/90 backdrop-blur-md border-b border-line">
      <div className="max-w-[1600px] mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link href="/admin" className="flex items-center gap-2.5 group flex-shrink-0">
            <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-md bg-saffron text-base">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3 12h7l2-7 4 14 2-7h3" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-floodlight text-[14px] tracking-tight">PLAYINDIA · ADMIN</span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-muted mt-0.5">CONTROL ROOM</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {PRIMARY.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-3 py-1.5 text-sm rounded-md transition-colors ${
                  isActive(l.href) ? 'text-base bg-saffron' : 'text-floodlight hover:text-saffron'
                }`}
              >
                {l.label}
              </Link>
            ))}

            {/* More dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreOpen((v) => !v)}
                onBlur={() => setTimeout(() => setMoreOpen(false), 150)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors inline-flex items-center gap-1 ${
                  SECONDARY.some((s) => isActive(s.href)) ? 'text-saffron' : 'text-floodlight hover:text-saffron'
                }`}
              >
                More
                <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {moreOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-line bg-surface shadow-2xl py-1.5 overflow-hidden">
                  {SECONDARY.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        isActive(l.href) ? 'text-saffron bg-base' : 'text-floodlight hover:bg-base hover:text-saffron'
                      }`}
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {adminInfo && (
              <div className="flex items-center gap-2.5 text-right">
                <div className="text-right leading-none">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted">Operator</div>
                  <div className="text-sm text-floodlight mt-0.5">{adminInfo.name || 'Admin'}</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-saffron text-base font-display flex items-center justify-center text-sm">
                  {(adminInfo.name || 'A').charAt(0).toUpperCase()}
                </div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="text-floodlight hover:text-saffron text-sm font-mono uppercase tracking-[0.16em] transition-colors"
              title="Sign out"
            >
              ⎋ Sign out
            </button>
          </div>

          {/* Mobile button */}
          <div className="lg:hidden flex items-center gap-3">
            {adminInfo && (
              <div className="w-8 h-8 rounded-full bg-saffron text-base font-display flex items-center justify-center text-sm">
                {(adminInfo.name || 'A').charAt(0).toUpperCase()}
              </div>
            )}
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-line text-floodlight"
              aria-label="Menu"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-line py-4 grid grid-cols-2 gap-1">
            {[...PRIMARY, ...SECONDARY].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-2.5 rounded-md text-sm ${
                  isActive(l.href) ? 'text-base bg-saffron' : 'text-floodlight hover:bg-surface'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="col-span-2 mt-2 px-3 py-2.5 text-sm font-mono uppercase tracking-[0.16em] text-saffron border border-line rounded-md"
            >
              ⎋ Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default AdminNav;
