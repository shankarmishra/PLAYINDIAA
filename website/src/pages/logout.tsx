import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /logout — Goodbye/logout page.
   Clears localStorage, shows polished signed-out card with sign-in-again CTA.
   ========================================================================= */

const LogoutPage = () => {
  const [signOutAt, setSignOutAt] = useState('');

  useEffect(() => {
    // Clear all auth-related state from localStorage
    if (typeof window !== 'undefined') {
      try {
        const keysToClear = [
          'userToken',
          'user',
          'pendingUserEmail',
          'pendingUserData',
          'adminToken',
          'admin',
          'session',
        ];
        keysToClear.forEach((k) => {
          try {
            localStorage.removeItem(k);
          } catch {}
        });
        // sessionStorage too, in case any session keys live there
        try { sessionStorage.clear(); } catch {}
      } catch (e) {
        console.error('Logout cleanup failed:', e);
      }
    }
    setSignOutAt(
      new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kolkata',
      }),
    );
  }, []);

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Signed out — PlayIndia</title>
        <meta name="description" content="You’re signed out of PlayIndia. Come back any time." />
      </Head>

      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="relative max-w-3xl mx-auto px-5 lg:px-8 py-20 w-full">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Session cleared
          </div>

          <h1 className="display-tight text-floodlight text-6xl lg:text-8xl leading-[0.85]">
            Match
            <br />
            <span className="text-saffron">over.</span>
            <br />
            For now.
          </h1>

          <div className="mt-12 card p-7 lg:p-10">
            <div className="grid sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-2">
                <div className="w-14 h-14 rounded-full bg-saffron/15 border border-saffron/40 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-saffron" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                  </svg>
                </div>
              </div>
              <div className="sm:col-span-10">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ signed out</div>
                <h2 className="font-display text-floodlight text-3xl mb-3">You’re out clean.</h2>
                <p className="text-floodlight/80 text-base leading-relaxed">
                  Your session, tokens and cached data are wiped from this browser. Wallet balance, bookings and squads stay safe on the network — they’ll be right where you left them when you sign back in.
                </p>

                <div className="mt-6 pt-5 border-t border-line grid grid-cols-2 gap-px bg-line border-y-0 border-x-0">
                  <div className="bg-base p-4 -mx-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">signed out at</div>
                    <div className="mt-1 font-display tnum text-floodlight text-xl">{signOutAt || '—'} IST</div>
                  </div>
                  <div className="bg-base p-4 pl-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">device</div>
                    <div className="mt-1 text-floodlight text-sm">This browser only</div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/login" className="btn-lime">
                    Sign in again
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Link>
                  <Link href="/" className="btn-ghost">
                    Back to home
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Footer hints */}
          <div className="mt-10 grid sm:grid-cols-3 gap-3 text-sm">
            <Link href="/find-players" className="border border-line rounded-xl p-4 hover:border-saffron transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ explore</div>
              <div className="mt-1 text-floodlight">Find players</div>
            </Link>
            <Link href="/help" className="border border-line rounded-xl p-4 hover:border-saffron transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ self-serve</div>
              <div className="mt-1 text-floodlight">Help centre</div>
            </Link>
            <Link href="/contact" className="border border-line rounded-xl p-4 hover:border-saffron transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ reach us</div>
              <div className="mt-1 text-floodlight">Contact the team</div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LogoutPage;
