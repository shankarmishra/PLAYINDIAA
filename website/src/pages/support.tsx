import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /support — Support ticket entry.
   Channel chooser, big contact form, response-time stat, status checker stub.
   ========================================================================= */

const CHANNELS = [
  {
    code: 'S-01',
    label: 'Submit ticket',
    icon: 'ticket',
    sub: 'Best for billing, refunds, KYC stuck, payout disputes.',
    avg: '3h 22m',
    accent: 'lime',
  },
  {
    code: 'S-02',
    label: 'Phone callback',
    icon: 'phone',
    sub: 'Drop your number — we call back in your IST window.',
    avg: '~45 min',
    accent: 'lime',
  },
  {
    code: 'S-03',
    label: 'WhatsApp chat',
    icon: 'chat',
    sub: 'For quick clarifications, OTP issues, login locks.',
    avg: '~12 min',
    accent: 'saffron',
  },
  {
    code: 'S-04',
    label: 'Walk-in desk',
    icon: 'pin',
    sub: 'Bengaluru HQ · 14th Cross, Indiranagar · by appointment.',
    avg: 'Mon-Fri',
    accent: 'saffron',
  },
];

const CATEGORIES = [
  'Account & login',
  'KYC verification',
  'Bookings & PlayPoints',
  'Coach disputes',
  'Wallet & payouts',
  'Store orders',
  'Delivery partners',
  'Tournaments',
  'Safety / harassment',
  'Other',
];

const SupportPage = () => {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [ticketId, setTicketId] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [statusInput, setStatusInput] = useState('');
  const [statusResult, setStatusResult] = useState<null | { id: string; status: string; eta: string; agent: string }>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate a mock ticket id
    const id = `PI-${Math.floor(Math.random() * 90000 + 10000)}`;
    setTicketId(id);
    setSubmitted(true);
  };

  const checkStatus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusInput.trim()) return;
    // Stub: simulate a lookup
    setStatusResult({
      id: statusInput.toUpperCase(),
      status: 'In review',
      eta: 'Within 6 hours',
      agent: 'Priya · Tier-2 support',
    });
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'ticket':
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2a2 2 0 0 0 0 4v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2a2 2 0 0 0 0-4V8Z" />
            <path d="M15 5v14" strokeDasharray="2 2" />
          </svg>
        );
      case 'phone':
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.72 2.03Z" />
          </svg>
        );
      case 'chat':
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
          </svg>
        );
      case 'pin':
        return (
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Support — PlayIndia</title>
        <meta name="description" content="Raise a support ticket. Players, coaches, stores, delivery partners — every queue is staffed in IST hours." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Support desk · open Mon-Sat
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              We pick
              <br />
              <span className="text-saffron">up.</span>
              <br />
              Promise.
            </h1>
            <div className="lg:col-span-4">
              <div className="card p-5">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ live stat</div>
                <div className="display tnum text-floodlight text-5xl leading-none">3h 22m</div>
                <div className="mt-2 text-floodlight/70 text-sm">avg. first response · last 7 days</div>
                <div className="mt-4 pt-4 border-t border-line flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                  <span>open queue</span>
                  <span className="text-floodlight">47 tickets</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                  <span>closed today</span>
                  <span className="text-saffron">128</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Channels ──────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ pick a lane</div>
              <h2 className="display text-floodlight text-4xl lg:text-6xl leading-[0.92]">
                Four ways
                <br />
                to reach us.
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              Different problems need different speeds. Pick the channel that matches how urgent yours is.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {CHANNELS.map((c) => (
              <div key={c.code} className="bg-base p-6 lg:p-7 hover:bg-surface/40 transition-colors group">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{c.code}</span>
                  <span
                    className="text-saffron opacity-70 group-hover:opacity-100 transition"
                    style={{ color: c.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                  >
                    {renderIcon(c.icon)}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-floodlight text-xl">{c.label}</h3>
                <p className="mt-2 text-floodlight/70 text-sm leading-relaxed">{c.sub}</p>
                <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">avg reply</span>
                  <span className="font-display tnum text-floodlight text-lg">{c.avg}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form + status checker ─────────────────────────────────────── */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-10">
          {/* Left — big form */}
          <div className="lg:col-span-8">
            <div className="card p-7 lg:p-10">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-saffron/15 border border-saffron/40 flex items-center justify-center mx-auto mb-6">
                    <svg viewBox="0 0 24 24" className="w-8 h-8 text-saffron" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ ticket raised</div>
                  <h2 className="font-display text-floodlight text-3xl mb-3">Caught it. We’re on.</h2>
                  <p className="text-floodlight/70 text-sm max-w-md mx-auto mb-5">
                    Your ticket id is below — save it. We’ll reply on{' '}
                    <span className="text-floodlight font-mono">{email || 'your email'}</span>{' '}
                    within the day.
                  </p>
                  <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-saffron/50 bg-saffron/10">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">ticket</span>
                    <span className="font-display tnum text-floodlight text-xl">{ticketId}</span>
                  </div>
                  <div className="mt-7">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setSubject('');
                        setCategory('');
                        setMessage('');
                      }}
                      className="link-athletic text-saffron"
                    >
                      Raise another →
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ ticket</div>
                  <h2 className="font-display text-floodlight text-3xl lg:text-4xl mb-7">Tell us what broke.</h2>
                  <form onSubmit={submit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field id="t-name" label="Your name" value={name} onChange={setName} />
                      <Field id="t-email" label="Email" type="email" value={email} onChange={setEmail} />
                    </div>
                    <div>
                      <label htmlFor="t-category" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                        Category
                      </label>
                      <select
                        id="t-category"
                        required
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-lg bg-base border border-line text-floodlight px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition appearance-none"
                        style={{
                          backgroundImage:
                            'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\' stroke=\'%23caff33\' stroke-width=\'2\'><path d=\'M1 1l5 5 5-5\'/></svg>")',
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 1rem center',
                          paddingRight: '2.5rem',
                        }}
                      >
                        <option value="" disabled>Pick a queue…</option>
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <Field id="t-subject" label="Subject" value={subject} onChange={setSubject} placeholder="‘Coach session refund not received’" />
                    <div>
                      <label htmlFor="t-message" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                        Describe the issue
                      </label>
                      <textarea
                        id="t-message"
                        rows={7}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="What were you trying to do? What happened instead? Booking id, order id, screenshots — paste whatever you have."
                        className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition resize-none"
                      />
                      <div className="mt-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                        <span>tip: longer is better — saves a follow-up</span>
                        <span>{message.length} / 4000</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button type="submit" className="btn-lime !py-3.5">
                        Raise ticket
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                      </button>
                      <span className="text-muted text-sm">Or email <span className="text-saffron font-mono">help@playindia.com</span> direct</span>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Right — status checker + tips */}
          <div className="lg:col-span-4 space-y-5">
            <div className="card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ existing ticket</div>
              <h3 className="font-display text-floodlight text-xl mb-2">Check status</h3>
              <p className="text-floodlight/70 text-sm leading-relaxed mb-4">
                Already raised a ticket? Drop the id (e.g. PI-83942) to see where it’s sitting.
              </p>
              <form onSubmit={checkStatus} className="space-y-3">
                <input
                  value={statusInput}
                  onChange={(e) => setStatusInput(e.target.value)}
                  placeholder="PI-XXXXX"
                  className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted font-mono px-4 py-3 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
                />
                <button type="submit" className="btn-ghost w-full justify-center !py-3 !text-xs">
                  Look it up
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </form>

              {statusResult && (
                <div className="mt-5 pt-5 border-t border-line">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">found · {statusResult.id}</div>
                  <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron/15 border border-saffron/40 text-saffron font-mono text-[11px] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
                    {statusResult.status}
                  </div>
                  <div className="mt-3 text-floodlight/75 text-sm">
                    Reply ETA: <span className="text-floodlight">{statusResult.eta}</span>
                  </div>
                  <div className="mt-1 text-floodlight/65 text-xs">
                    Assigned: <span className="text-floodlight font-mono">{statusResult.agent}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ before you submit</div>
              <h3 className="font-display text-floodlight text-xl mb-3">Saves us both time</h3>
              <ul className="space-y-3 text-sm text-floodlight/80">
                {[
                  'Include booking / order / payout id if you have one',
                  'Note the IST timestamp when the issue happened',
                  'Attach screenshots — they cut reply time by half',
                  'For KYC issues, mention which document failed',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-saffron shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/help" className="card p-5 block group">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ self-serve</div>
                  <div className="mt-1 font-display text-floodlight text-lg">Browse help centre</div>
                  <div className="mt-1 text-floodlight/70 text-xs">94 articles · indexed by role</div>
                </div>
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-saffron group-hover:translate-x-1 transition" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const Field: React.FC<{
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}> = ({ id, label, type = 'text', value, onChange, placeholder }) => (
  <div>
    <label htmlFor={id} className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
      {label}
    </label>
    <input
      id={id}
      type={type}
      required
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
    />
  </div>
);

export default SupportPage;
