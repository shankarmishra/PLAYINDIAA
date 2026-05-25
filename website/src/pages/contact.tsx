import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /contact — split layout. Left: channels block. Right: message form.
   ========================================================================= */

const CHANNELS = [
  {
    code: 'C1',
    label: 'Players & coaches',
    contact: 'help@playindia.com',
    note: 'Account, bookings, payouts, KYC. Response within 24h.',
  },
  {
    code: 'C2',
    label: 'Stores & delivery',
    contact: 'partners@playindia.com',
    note: 'Onboarding, inventory, settlements, ad campaigns.',
  },
  {
    code: 'C3',
    label: 'Press & partnerships',
    contact: 'press@playindia.com',
    note: 'Media kit, leadership interviews, league tie-ups.',
  },
];

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No backend route yet — just log and confirm
    if (typeof window !== 'undefined') console.info('Contact form submission', form);
    setSent(true);
  };

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Contact — PlayIndia</title>
        <meta name="description" content="Get in touch with the PlayIndia team." />
      </Head>

      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-16 lg:pb-24">
          <div className="chip mb-7">
            <span className="chip-dot" />
            We answer fast
          </div>
          <h1 className="display-tight text-floodlight text-5xl sm:text-6xl lg:text-7xl leading-[0.9]">
            Talk
            <br />
            to the
            <br />
            <span className="text-saffron">team.</span>
          </h1>
        </div>
      </section>

      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-12 gap-10">
          {/* Channels */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ channels</div>
            <h2 className="display text-floodlight text-3xl lg:text-4xl mb-8">Three doors. Pick the right one.</h2>

            <div className="space-y-3">
              {CHANNELS.map((c) => (
                <a key={c.code} href={`mailto:${c.contact}`} className="block card p-5 group">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{c.code} · channel</span>
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-saffron opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </div>
                  <h3 className="mt-2 font-display text-floodlight text-xl">{c.label}</h3>
                  <div className="mt-1.5 font-mono text-sm text-saffron">{c.contact}</div>
                  <p className="mt-2 text-floodlight/70 text-sm">{c.note}</p>
                </a>
              ))}
            </div>

            <div className="mt-10 card p-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ desk · in-person</div>
              <h3 className="mt-2 font-display text-floodlight text-xl">Bengaluru HQ</h3>
              <p className="mt-2 text-floodlight/75 text-sm leading-relaxed">
                14th Cross, Indiranagar
                <br />
                Bengaluru 560038
                <br />
                <span className="text-muted">By appointment only · Mon–Fri 10:00–18:00 IST</span>
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="card p-7 lg:p-10">
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-saffron/15 border border-saffron/40 flex items-center justify-center mx-auto mb-5">
                    <svg viewBox="0 0 24 24" className="w-7 h-7 text-saffron" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
                    </svg>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron mb-2">/ sent</div>
                  <h2 className="font-display text-floodlight text-2xl mb-3">Message away.</h2>
                  <p className="text-floodlight/70 text-sm max-w-md mx-auto">
                    Someone will reply within one business day. Watch <span className="text-floodlight font-mono">{form.email || 'your inbox'}</span>.
                  </p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="mt-6 link-athletic text-saffron">
                    Send another →
                  </button>
                </div>
              ) : (
                <>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-1">/ message</div>
                  <h2 className="font-display text-floodlight text-3xl mb-6">Send a note</h2>
                  <form onSubmit={onSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field id="c-name"    label="Your name" value={form.name}    onChange={(v) => setForm({ ...form, name: v })} />
                      <Field id="c-email"   label="Email"     type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    </div>
                    <Field id="c-subject" label="Subject" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} />
                    <div>
                      <label htmlFor="c-message" className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
                        Message
                      </label>
                      <textarea
                        id="c-message"
                        rows={6}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us what you’re after…"
                        className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition resize-none"
                      />
                    </div>
                    <button type="submit" className="btn-lime !py-3.5">
                      Send message
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </button>
                  </form>
                  <div className="mt-7 pt-5 border-t border-line text-sm text-muted">
                    Looking for the help centre instead?{' '}
                    <Link href="/help" className="text-saffron hover:underline">Try our docs →</Link>
                  </div>
                </>
              )}
            </div>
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
}> = ({ id, label, type = 'text', value, onChange }) => (
  <div>
    <label htmlFor={id} className="block mb-2 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
      {label}
    </label>
    <input
      id={id}
      type={type}
      required
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 transition"
    />
  </div>
);

export default ContactPage;
