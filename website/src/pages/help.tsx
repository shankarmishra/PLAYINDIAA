import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /help — Help centre.
   Search bar (cosmetic), categorised topic grid, top FAQs, contact channels.
   ========================================================================= */

const CATEGORIES = [
  {
    code: 'H-01',
    title: 'Account',
    blurb: 'Sign-up, login, OTP, password resets, profile photo, deletion requests.',
    topics: ['Reset password', 'Change mobile number', 'Delete account', 'Profile photo upload'],
    accent: 'lime',
  },
  {
    code: 'H-02',
    title: 'Bookings',
    blurb: 'PlayPoints, pitch slots, coach sessions, cancellation rules, reschedules.',
    topics: ['Reschedule a slot', 'No-show policy', 'Group bookings', 'Coach availability'],
    accent: 'lime',
  },
  {
    code: 'H-03',
    title: 'Payouts',
    blurb: 'Wallet ledger, weekly settlements, bank linking, GST invoices, hold flags.',
    topics: ['Add bank account', 'Settlement schedule', 'Download invoice', 'Withdrawal limits'],
    accent: 'saffron',
  },
  {
    code: 'H-04',
    title: 'KYC',
    blurb: 'Aadhaar verification, face match, GSTIN proof, store license uploads.',
    topics: ['Re-submit Aadhaar', 'GST verification failed', 'Re-do face match', 'Document formats'],
    accent: 'saffron',
  },
  {
    code: 'H-05',
    title: 'Tournaments',
    blurb: 'Entry fees, bracket rules, walkovers, certificates, prize disbursement.',
    topics: ['Walkover rules', 'Prize money timeline', 'Certificate download', 'Bracket disputes'],
    accent: 'lime',
  },
  {
    code: 'H-06',
    title: 'Store & orders',
    blurb: 'Listings, stock sync, returns, refunds, delivery handoff, sponsored ads.',
    topics: ['Return window', 'Cancel an order', 'Sponsored placement', 'GST invoice download'],
    accent: 'lime',
  },
  {
    code: 'H-07',
    title: 'Delivery',
    blurb: 'Route assignment, weekly earnings, insurance claims, vehicle RC.',
    topics: ['Earnings dispute', 'Insurance claim', 'Update vehicle', 'Active hours'],
    accent: 'saffron',
  },
  {
    code: 'H-08',
    title: 'Safety & trust',
    blurb: 'Report a player, blocked accounts, fake review takedowns, child safety.',
    topics: ['Block someone', 'Report fake review', 'Child safety norms', 'Coach misconduct'],
    accent: 'saffron',
  },
];

const FAQS = [
  {
    q: 'My booking was cancelled by the coach — when do I get my refund?',
    a: 'Refunds land back in your PlayIndia wallet within 4 hours of a coach-side cancellation. If you want it back in your bank account, head to Wallet → Withdraw — it settles in 1-2 working days via UPI.',
  },
  {
    q: 'How long does KYC verification actually take?',
    a: 'Aadhaar + face match is instant for 92% of users. GSTIN and shop-license checks for stores take 1-3 working days because we cross-check with the actual GST portal. Delivery vehicle RC reviews are usually under 24 hours.',
  },
  {
    q: 'Can I book a pitch without creating an account?',
    a: 'Browsing PlayPoints is open to everyone — you can see live availability and pricing without signing in. But to actually lock a slot, you need a verified mobile number so the venue knows who turned up.',
  },
  {
    q: 'Why was my coach booking flagged as “held for review”?',
    a: 'A hold usually means the coach hasn’t completed their weekly attendance ledger, or a parent has raised an open complaint. We hold the payout — not the session — until the coach clears the flag. Email help@playindia.com if you’re the player affected.',
  },
  {
    q: 'Do you charge a commission on tournament entry fees?',
    a: 'Yes — 2.5% platform fee + payment gateway costs (around 1.8%). That’s it. No “convenience fee”, no “service charge”, no hidden line items. Organisers see the exact split before they publish.',
  },
  {
    q: 'I’m a store owner — when does my weekly settlement land?',
    a: 'Every Tuesday by 4pm IST, for the previous Mon–Sun cycle. If Tuesday is a bank holiday, it shifts to Wednesday. The settlement report is downloadable as a CSV from your dashboard with GST and TDS already split out.',
  },
];

const HelpPage = () => {
  const [query, setQuery] = useState('');

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Help centre — PlayIndia</title>
        <meta name="description" content="Search topics, browse categories, read the most common questions. Reach the PlayIndia team if you’re stuck." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=2400&q=85"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-20 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-base/85 via-base/95 to-base" />
        </div>
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Average reply 3h 22m · 6 days a week
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              Stuck?
              <br />
              <span className="text-saffron">Pakad lo</span>
              <br />
              the answer.
            </h1>
            <p className="lg:col-span-4 text-floodlight/80 text-lg leading-relaxed">
              Search a topic, browse a category, or just yell at the team. We answer in your inbox the same working day — promise made on the pitch.
            </p>
          </div>

          {/* Search bar (cosmetic) */}
          <div className="mt-12 card p-3 lg:p-4 max-w-3xl">
            <div className="flex items-center gap-3 px-3 lg:px-4">
              <svg viewBox="0 0 24 24" className="w-5 h-5 lg:w-6 lg:h-6 text-saffron" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="‘refund my PlayPoints booking’, ‘update Aadhaar’, ‘store payouts’…"
                className="flex-1 bg-transparent text-floodlight placeholder:text-muted py-3 lg:py-3.5 focus:outline-none text-base lg:text-lg"
              />
              <button className="btn-lime !py-2.5 !px-4 !text-xs hidden sm:inline-flex">
                Search
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </div>
            <div className="mt-3 px-3 lg:px-4 flex flex-wrap gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
              <span>/ try:</span>
              {['cancellation', 'kyc stuck', 'wallet withdraw', 'change mobile'].map((t) => (
                <button
                  key={t}
                  onClick={() => setQuery(t)}
                  className="px-2 py-0.5 rounded-full border border-line hover:border-lime hover:text-saffron transition"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ topics</div>
              <h2 className="display text-floodlight text-4xl lg:text-6xl">
                Pick a
                <br />
                category.
              </h2>
            </div>
            <p className="lg:col-span-5 text-floodlight/75 text-base leading-relaxed">
              Eight rooms in the help centre. Each one has the four most asked questions surfaced up top.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            {CATEGORIES.map((c) => (
              <article key={c.code} className="bg-base p-6 lg:p-7 hover:bg-surface/40 transition-colors group">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{c.code}</span>
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full"
                    style={{ background: c.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                  />
                </div>
                <h3 className="mt-3 font-display text-floodlight text-2xl">{c.title}</h3>
                <p className="mt-2 text-floodlight/70 text-sm leading-relaxed">{c.blurb}</p>
                <ul className="mt-5 space-y-2">
                  {c.topics.map((t) => (
                    <li key={t} className="flex items-center gap-2 text-sm text-floodlight/85 group/topic">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 text-muted group-hover/topic:text-saffron transition" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                      <span className="hover:text-saffron cursor-pointer transition">{t}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top FAQs ──────────────────────────────────────────────────── */}
      <section className="relative bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 mb-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ asked every week</div>
              <h2 className="display text-floodlight text-4xl lg:text-6xl leading-[0.9]">
                Top
                <br />
                <span className="text-saffron">FAQs</span>.
              </h2>
              <p className="mt-5 text-floodlight/70 text-base leading-relaxed">
                The six we field in support tickets, group chats and at MIG Club tea-breaks more than any others.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {FAQS.map((f, i) => (
                <FaqRow key={i} idx={i} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Still stuck — contact ─────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">
          <div className="card p-7 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ nothing fits?</div>
              <h2 className="display text-floodlight text-4xl lg:text-5xl leading-[0.9]">
                Bhej do email,
                <br />
                hum jawab denge.
              </h2>
              <p className="mt-5 text-floodlight/75 text-base leading-relaxed max-w-xl">
                If the centre doesn’t have what you need, raise a support ticket. Players, coaches and store owners go to different queues so you don’t wait behind irrelevant tickets.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/support" className="btn-lime">
                  Raise a ticket
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>
                <Link href="/contact" className="btn-ghost">
                  Or write to us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid gap-3">
              <ContactStrip code="K1" tone="lime" head="help@playindia.com" sub="Players · coaches · KYC" />
              <ContactStrip code="K2" tone="saffron" head="partners@playindia.com" sub="Stores · delivery · settlements" />
              <ContactStrip code="K3" tone="floodlight" head="+91 80 4000 1100" sub="Mon-Sat · 10:00–19:00 IST" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const FaqRow: React.FC<{ idx: number; q: string; a: string }> = ({ idx, q, a }) => {
  const [open, setOpen] = useState(idx === 0);
  return (
    <div className="card p-5 lg:p-6 cursor-pointer" onClick={() => setOpen(!open)}>
      <div className="flex items-start justify-between gap-5">
        <div className="flex items-start gap-4">
          <span className="font-display text-saffron text-2xl tnum leading-none mt-0.5">{String(idx + 1).padStart(2, '0')}</span>
          <h3 className="font-display text-floodlight text-lg lg:text-xl leading-tight">{q}</h3>
        </div>
        <span className={`shrink-0 mt-1 w-7 h-7 rounded-full border border-line flex items-center justify-center transition-transform ${open ? 'rotate-45 border-lime bg-lime/10' : ''}`}>
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-saffron" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </div>
      {open && (
        <p className="mt-4 text-floodlight/75 text-[15px] leading-relaxed pl-9">{a}</p>
      )}
    </div>
  );
};

const ContactStrip: React.FC<{ code: string; tone: 'lime' | 'saffron' | 'floodlight'; head: string; sub: string }> = ({ code, tone, head, sub }) => (
  <div className="border border-line rounded-xl p-4 bg-base/40 hover:border-lime transition-colors">
    <div className="flex items-center justify-between">
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{code} / channel</span>
      <span
        className="inline-block w-1.5 h-1.5 rounded-full"
        style={{ background: tone === 'lime' ? 'var(--color-lime)' : tone === 'saffron' ? 'var(--color-saffron)' : 'var(--color-floodlight)' }}
      />
    </div>
    <div className="mt-2 font-display text-floodlight text-lg break-all">{head}</div>
    <div className="mt-1 text-floodlight/70 text-xs">{sub}</div>
  </div>
);

export default HelpPage;
