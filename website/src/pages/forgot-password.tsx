import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send a password reset email
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-base text-floodlight overflow-hidden">
      <Head>
        <title>Forgot password — PlayIndia</title>
        <meta name="description" content="Reset your PlayIndia account password" />
      </Head>

      <div className="floodlight absolute inset-0" aria-hidden="true" />
      <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative max-w-md mx-auto px-5 py-14 lg:py-20">
        <div className="chip mb-6">
          <span className="chip-dot" />
          Locked out?
        </div>
        <h1 className="display-tight text-floodlight text-5xl lg:text-6xl leading-[0.86] mb-3">
          Get back in
          <br />
          <span className="text-saffron">the game.</span>
        </h1>
        <p className="text-floodlight/70 text-base mb-8">
          Enter the email tied to your account. We’ll send a reset link.
        </p>

        <div className="card p-7">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-saffron/15 border border-saffron/40 flex items-center justify-center mx-auto mb-5">
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-saffron" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                </svg>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron mb-2">/ link sent</div>
              <h2 className="font-display text-floodlight text-2xl mb-3">Check your inbox</h2>
              <p className="text-floodlight/70 text-sm">
                If <span className="text-floodlight font-mono">{email}</span> is on the network, the reset link will land within 60 seconds.
              </p>
              <button
                onClick={() => { setSubmitted(false); setEmail(''); }}
                className="mt-6 link-athletic text-saffron"
              >
                Send another →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
                />
              </div>

              <button type="submit" className="btn-lime w-full justify-center !py-3.5">
                Send reset link
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </form>
          )}

          <div className="mt-7 pt-5 border-t border-line flex items-center justify-between text-sm">
            <Link href="/login" className="text-muted hover:text-saffron transition-colors">
              ← Back to sign in
            </Link>
            <Link href="/support" className="link-athletic text-floodlight text-[10px]">
              Need help?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
