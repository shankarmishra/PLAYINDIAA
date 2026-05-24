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

const Layout: React.FC<LayoutProps> = ({
  children,
  title = 'PlayIndia — A floodlit sports network for every player, coach & store',
  description = 'PlayIndia connects players, coaches, sports stores and delivery partners across the country. Find a coach, book a pitch, run a tournament, sell your kit.',
  showNav = true,
}) => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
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
                <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-md bg-saffron text-base">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M4 4 L20 4 L20 20 L4 20 Z" />
                    <path d="M4 12 L20 12" />
                    <path d="M12 4 L12 20" />
                  </svg>
                  <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-saffron animate-pulse" />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-floodlight text-[15px] tracking-tight">PLAYINDIA</span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-muted mt-0.5">EST · 2025</span>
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
                <Link href="/login" className="text-sm text-floodlight hover:text-saffron px-3 py-2 transition-colors">
                  Sign in
                </Link>
                <Link href="/register" className="btn-lime !py-2.5 !px-4 text-xs">
                  Join the league
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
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
                  <Link href="/login" className="px-3 py-3 rounded-md text-sm text-floodlight">
                    Sign in
                  </Link>
                  <Link href="/register" className="btn-lime !w-full justify-center mt-2">
                    Join the league
                  </Link>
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
