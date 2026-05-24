import React, { ReactNode } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface StoreLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

const NAV_LINKS: { href: string; label: string }[] = [
  { href: '/store', label: 'Dashboard' },
  { href: '/store/products', label: 'Products' },
  { href: '/store/orders', label: 'Orders' },
  { href: '/store/inventory', label: 'Inventory' },
  { href: '/store/analytics', label: 'Analytics' },
  { href: '/store/profile', label: 'Profile' },
  { href: '/store/settings', label: 'Settings' },
];

const StoreLayout: React.FC<StoreLayoutProps> = ({
  children,
  title = 'Store Dashboard - TeamUp India',
  description = 'Manage your sports store on TeamUp India',
}) => {
  const router = useRouter();

  const isActive = (path: string) => {
    if (path === '/store') return router.pathname === '/store';
    return router.pathname === path || router.pathname.startsWith(path + '/');
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('userToken');
      localStorage.removeItem('user');
    }
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>

      {/* Store top bar */}
      <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-3.5 flex items-center gap-6">
          <Link href="/store" className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ store</span>
            <span className="font-display text-floodlight text-lg leading-none">PlayIndia</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 ml-4 flex-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-2 text-xs font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                  isActive(l.href)
                    ? 'text-base bg-saffron'
                    : 'text-floodlight/70 hover:text-floodlight hover:bg-surface-2/60'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Mobile compact nav (scrollable) */}
          <nav className="lg:hidden flex items-center gap-1 overflow-x-auto flex-1 -mx-1 px-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`flex-shrink-0 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                  isActive(l.href)
                    ? 'text-base bg-saffron'
                    : 'text-floodlight/70 hover:text-floodlight bg-surface-2/40'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={handleLogout}
            className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full border border-line text-xs font-mono uppercase tracking-[0.18em] text-floodlight/80 hover:border-saffron hover:text-saffron transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            Logout
          </button>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
};

export default StoreLayout;
