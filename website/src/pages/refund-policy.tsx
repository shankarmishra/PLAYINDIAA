import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /refund-policy — Refund policy.
   Section per product type with specific timelines.
   ========================================================================= */

const EFFECTIVE_DATE = '15 January 2026';
const LAST_UPDATED = '04 May 2026';

const TOC = [
  { id: 'r1', n: '01', label: 'How refunds work' },
  { id: 'r2', n: '02', label: 'Coach session bookings' },
  { id: 'r3', n: '03', label: 'PlayPoint pitch slots' },
  { id: 'r4', n: '04', label: 'Tournament entry fees' },
  { id: 'r5', n: '05', label: 'Store orders' },
  { id: 'r6', n: '06', label: 'Wallet credits' },
  { id: 'r7', n: '07', label: 'Disputes & escalations' },
];

const RefundPolicyPage = () => {
  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Refund policy — PlayIndia</title>
        <meta name="description" content="How and when refunds are processed across coach sessions, pitch bookings, tournament fees, store orders and wallet credits." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Real timelines · no fine print games
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              Paisa wapas,
              <br />
              <span className="text-saffron">on time.</span>
            </h1>
            <p className="lg:col-span-4 text-floodlight/80 text-base leading-relaxed">
              We hate refund disputes as much as you do. So we wrote down exactly when each thing gets refunded, in days, on which rail (wallet vs bank), and what triggers a hold.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
            <span><span className="text-saffron">effective</span> · {EFFECTIVE_DATE}</span>
            <span className="opacity-30">·</span>
            <span><span className="text-saffron">last updated</span> · {LAST_UPDATED}</span>
          </div>
        </div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10">
          {/* TOC */}
          <aside className="lg:col-span-4">
            <div className="card p-6 lg:sticky lg:top-24">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-4">/ contents</div>
              <ol className="space-y-2.5">
                {TOC.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="flex items-baseline gap-3 group">
                      <span className="font-display tnum text-muted text-sm group-hover:text-saffron transition w-8">{t.n}</span>
                      <span className="text-floodlight/80 group-hover:text-saffron text-sm transition">{t.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-6 pt-5 border-t border-line">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron mb-2">/ in a hurry?</div>
                <div className="text-floodlight/80 text-sm leading-relaxed">
                  Most wallet refunds are <span className="text-saffron">instant</span>. Bank refunds take 5–7 working days due to NPCI &amp; bank settlement cycles.
                </div>
              </div>
            </div>
          </aside>

          {/* Sections */}
          <article className="lg:col-span-8 space-y-14">

            <Section id="r1" n="01" title="How refunds work">
              <P>
                When you’re entitled to a refund, we credit it to the original payment method by default:
              </P>
              <List items={[
                <><strong>PlayIndia wallet:</strong> instant — within 4 hours of approval, almost always under 15 minutes.</>,
                <><strong>UPI / net banking:</strong> 3–5 working days. Settlement is governed by NPCI and your bank — we cannot speed up your bank’s back-office.</>,
                <><strong>Cards (credit / debit):</strong> 5–7 working days to appear on your statement, sometimes 10 for international cards.</>,
                <><strong>Cash-on-pitch:</strong> credited to your wallet only; we do not disburse cash back.</>,
              ]} />
              <P>
                We send an email + push notification at three points: refund approved, refund initiated, refund settled. If you don’t see the funds within the timelines above, the email contains the ARN / RRN you can quote to your bank.
              </P>
            </Section>

            <Section id="r2" n="02" title="Coach session bookings">
              <Table
                rows={[
                  ['Cancelled by you · 24h+ before session', '100% refund · wallet instant'],
                  ['Cancelled by you · 4h–24h before session', '50% refund · wallet instant'],
                  ['Cancelled by you · under 4h', 'No refund · session fee held by coach'],
                  ['Cancelled by coach · any time', '100% refund · wallet instant · coach rating capped'],
                  ['Coach no-show', '100% refund + ₹100 inconvenience credit'],
                  ['Force majeure (heavy rain, civic shutdown)', '100% refund · wallet within 24h'],
                ]}
              />
              <P>
                Re-scheduling is free up to 6 hours before the session — use the in-app reschedule flow, not cancel + re-book. Recurring batches follow the same rules per session, computed individually.
              </P>
            </Section>

            <Section id="r3" n="03" title="PlayPoint pitch slots">
              <Table
                rows={[
                  ['Cancelled · 12h+ before slot', '100% refund · wallet instant'],
                  ['Cancelled · 2h–12h before slot', '50% refund · wallet instant'],
                  ['Cancelled · under 2h', 'No refund · slot fee held by venue'],
                  ['Venue closure / double-booking', '100% refund + 1 free re-slot credit'],
                  ['Weather wash-out (verified)', '100% refund · 2-tap claim in app'],
                ]}
              />
              <P>
                Group bookings (5+ players) get a 50% refund window extended to <span className="text-floodlight">6 hours</span> because squad logistics in Mumbai are what they are.
              </P>
            </Section>

            <Section id="r4" n="04" title="Tournament entry fees">
              <Table
                rows={[
                  ['Withdrawn · before registration deadline', '100% refund minus ₹50 admin fee'],
                  ['Withdrawn · after deadline, before fixtures', '50% refund · wallet within 48h'],
                  ['Withdrawn · after fixtures published', 'No refund · slot is reallocated'],
                  ['Tournament cancelled by organiser', '100% refund · wallet within 72h · platform fee waived'],
                  ['Walkover received in your favour', 'Entry fee retained · prize progresses normally'],
                ]}
              />
              <P>
                Prize money is disbursed to your wallet within 14 working days of the tournament end, subject to applicable TDS deduction. Disputed results pause disbursement until the organiser uploads the resolved scorecard.
              </P>
            </Section>

            <Section id="r5" n="05" title="Store orders">
              <Table
                rows={[
                  ['Cancelled before dispatch', '100% refund · same-rail · 3–5 working days'],
                  ['Cancelled after dispatch, before delivery', '100% refund minus ₹80 reverse-logistics fee'],
                  ['Damaged on arrival · reported within 48h', '100% refund or replacement · buyer’s choice'],
                  ['Wrong item shipped', '100% refund + pickup arranged in 48h'],
                  ['Counterfeit confirmed by brand', '100% refund + ₹500 trust credit · seller penalised'],
                  ['Buyer remorse · undamaged, unused, original packaging', '100% refund minus 8% restocking · 7-day window'],
                ]}
              />
              <P>
                Personalised items (custom-printed jerseys, fitted gloves, name-engraved bats) are non-returnable except for manufacturing defect.
              </P>
            </Section>

            <Section id="r6" n="06" title="Wallet credits">
              <P>
                PlayIndia wallet balance is your money held in a nodal account regulated under the RBI Prepaid Payment Instruments framework. You can withdraw to your linked bank account at any time, free of charge.
              </P>
              <List items={[
                'Withdraw requests under ₹50,000 settle within 24 hours.',
                'Withdraw requests above ₹50,000 settle within 48 hours, subject to a one-time KYC re-verification.',
                'Promotional credits (welcome bonus, referral reward) are non-withdrawable — usable for bookings only.',
                'Wallet balances are non-interest bearing.',
                'Inactivity above 12 months triggers a confirmation email; persistent inactivity over 36 months leads to the balance being escrowed and recoverable via written claim.',
              ]} />
            </Section>

            <Section id="r7" n="07" title="Disputes & escalations">
              <P>
                If you disagree with a refund decision, raise a dispute from the relevant booking / order page within 7 days of the original decision. Disputes are reviewed by an independent tier-2 team that did not handle the original case.
              </P>
              <List items={[
                'Tier-2 review · resolved within 5 working days.',
                'Unresolved at tier-2 · escalated to the Grievance Officer (see Privacy Policy, Section 11).',
                'Unresolved at grievance · the consumer may approach the Consumer Disputes Redressal Forum or the relevant ODR portal as per Indian law.',
              ]} />
              <div className="mt-6 card p-5 lg:p-6 not-prose">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ refund desk</div>
                <div className="font-display text-floodlight text-lg">refunds@playindia.com</div>
                <div className="mt-2 text-floodlight/75 text-sm">Mon-Sat · 10:00–19:00 IST · response within 1 working day</div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href="/support" className="btn-lime !py-2.5 !px-4 !text-xs">
                    Raise a ticket
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Link>
                  <Link href="/help" className="btn-ghost !py-2.5 !px-4 !text-xs">
                    Browse the help centre
                  </Link>
                </div>
              </div>
            </Section>

            <div className="mt-10 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                / end of policy · v 3.2
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/privacy" className="link-athletic text-saffron">Privacy policy →</Link>
                <Link href="/terms" className="link-athletic text-saffron">Terms of service →</Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

const Section: React.FC<{ id: string; n: string; title: string; children: React.ReactNode }> = ({ id, n, title, children }) => (
  <section id={id} className="scroll-mt-24">
    <div className="flex items-baseline gap-5 mb-5">
      <span className="font-display text-saffron text-3xl tnum leading-none">{n}</span>
      <h2 className="font-display text-floodlight text-3xl lg:text-4xl leading-tight">{title}</h2>
    </div>
    <div className="space-y-4 text-floodlight/80 text-[15px] leading-relaxed pl-0 lg:pl-12">
      {children}
    </div>
  </section>
);

const P: React.FC<{ children: React.ReactNode }> = ({ children }) => <p>{children}</p>;

const List: React.FC<{ items: React.ReactNode[] }> = ({ items }) => (
  <ul className="space-y-2.5">
    {items.map((it, i) => (
      <li key={i} className="flex items-start gap-3">
        <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
        <span>{it}</span>
      </li>
    ))}
  </ul>
);

const Table: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <div className="not-prose mt-2 rounded-xl border border-line overflow-hidden">
    <div className="grid grid-cols-12 bg-surface-2 px-4 py-3">
      <div className="col-span-7 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">scenario</div>
      <div className="col-span-5 font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">refund</div>
    </div>
    <div className="divide-y divide-line">
      {rows.map(([scenario, refund], i) => (
        <div key={i} className="grid grid-cols-12 px-4 py-3.5 bg-base hover:bg-surface/30 transition">
          <div className="col-span-7 text-floodlight/85 text-sm">{scenario}</div>
          <div className="col-span-5 text-floodlight text-sm font-mono tnum">{refund}</div>
        </div>
      ))}
    </div>
  </div>
);

export default RefundPolicyPage;
