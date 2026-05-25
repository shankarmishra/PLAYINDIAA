import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /privacy — Privacy policy.
   STADIUM-themed legal page. TOC + clearly sectioned text with real legal tone.
   ========================================================================= */

const EFFECTIVE_DATE = '15 January 2026';
const LAST_UPDATED = '04 May 2026';

const TOC = [
  { id: 's1', n: '01', label: 'Who we are' },
  { id: 's2', n: '02', label: 'What we collect' },
  { id: 's3', n: '03', label: 'How we use it' },
  { id: 's4', n: '04', label: 'Sharing & disclosure' },
  { id: 's5', n: '05', label: 'Payments & financial data' },
  { id: 's6', n: '06', label: 'Retention' },
  { id: 's7', n: '07', label: 'Your rights' },
  { id: 's8', n: '08', label: 'Children & under-18 players' },
  { id: 's9', n: '09', label: 'Security' },
  { id: 's10', n: '10', label: 'Changes to this policy' },
  { id: 's11', n: '11', label: 'Contact the grievance officer' },
];

const PrivacyPage = () => {
  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Privacy policy — PlayIndia</title>
        <meta name="description" content="How PlayIndia collects, stores, uses and protects your information. Compliant with India's DPDP Act 2023." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Compliant with the DPDP Act 2023
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              Privacy,
              <br />
              <span className="text-saffron">honestly</span>
              <br />
              written.
            </h1>
            <div className="lg:col-span-4 text-floodlight/80 text-base leading-relaxed">
              <p>
                You don’t need a law degree to read this. It says what we collect, why we collect it, who we share it with — and what you can ask us to delete.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
            <span><span className="text-saffron">effective</span> · {EFFECTIVE_DATE}</span>
            <span className="opacity-30">·</span>
            <span><span className="text-saffron">last updated</span> · {LAST_UPDATED}</span>
            <span className="opacity-30">·</span>
            <span>governed by Indian law · Mumbai jurisdiction</span>
          </div>
        </div>
      </section>

      {/* ── Body with TOC ─────────────────────────────────────────────── */}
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
              <div className="mt-6 pt-5 border-t border-line text-xs text-muted leading-relaxed">
                Questions? Email{' '}
                <a href="mailto:privacy@playindia.com" className="text-saffron hover:underline font-mono">privacy@playindia.com</a>
              </div>
            </div>
          </aside>

          {/* Sections */}
          <article className="lg:col-span-8 space-y-14">
            <Section id="s1" n="01" title="Who we are">
              <P>
                PlayIndia is operated by <strong className="text-floodlight">PlayIndia Sports Networks Pvt. Ltd.</strong> ("PlayIndia", "we", "us", "our"), a private limited company incorporated under the Companies Act, 2013, with its registered office in Mumbai, Maharashtra, India.
              </P>
              <P>
                This policy applies to the PlayIndia website, mobile apps (Android & iOS), and any associated services (collectively, the "Platform"). By creating an account or using the Platform, you consent to the practices described here.
              </P>
            </Section>

            <Section id="s2" n="02" title="What we collect">
              <P>We collect only what is needed to run the Platform safely. Categories of data we process:</P>
              <List items={[
                <><strong>Account data:</strong> name, mobile number, email, date of birth, role (player / coach / store / delivery), and chosen city.</>,
                <><strong>KYC data:</strong> Aadhaar number (masked, never stored in full), face-match selfie, GSTIN (for stores), shop license, vehicle RC & insurance (for delivery partners). Aadhaar is verified via UIDAI-authorised agents and the underlying number is not retained on our servers.</>,
                <><strong>Activity data:</strong> bookings, sessions attended, store orders, tournament entries, chat metadata, in-app navigation events, device model, OS version.</>,
                <><strong>Location data:</strong> approximate (city / pin-code) and, only when you grant permission and a feature requires it (e.g. nearby player discovery, delivery routing), precise GPS coordinates.</>,
                <><strong>Payment data:</strong> handled by RBI-licensed payment aggregators. We see only the last 4 digits, network, and transaction identifiers — not full card numbers or UPI VPAs in clear text.</>,
                <><strong>Communications:</strong> messages you send to our support desk and, with your consent, recordings of phone-support calls for quality review.</>,
              ]} />
            </Section>

            <Section id="s3" n="03" title="How we use it">
              <P>Your data powers six concrete things and nothing else:</P>
              <List items={[
                'Running your account and surfacing relevant matches, coaches, pitches and stores.',
                'Verifying identity (KYC) so the badge on a coach’s profile actually means something.',
                'Processing payments, payouts, refunds, GST invoices and TDS where applicable.',
                'Operational notifications — booking confirmations, payout updates, security alerts (these you cannot opt out of without disabling the corresponding feature).',
                'Optional marketing — newsletters, promotional offers (opt-in only; one-tap unsubscribe in every mail).',
                'Fraud prevention, dispute resolution, safety reviews and statutory reporting where required.',
              ]} />
              <P>
                We do <strong>not</strong> sell your personal data. We do not run third-party advertising trackers on the Platform for behavioural targeting outside it.
              </P>
            </Section>

            <Section id="s4" n="04" title="Sharing & disclosure">
              <P>We share data only with the categories below, under written contract and on a need-to-know basis:</P>
              <List items={[
                <><strong>Service providers:</strong> cloud hosting (AWS Mumbai region), email delivery, SMS/OTP gateways, payment aggregators, KYC verification partners.</>,
                <><strong>Counterparties in a transaction:</strong> if you book a coach, the coach sees your name and contact; if you place a store order, the store sees the delivery address.</>,
                <><strong>Law-enforcement / courts:</strong> when compelled by a lawful order issued in India, and only to the minimum extent required.</>,
                <><strong>Successor entities:</strong> in the event of a merger, acquisition or asset transfer, subject to this policy continuing to apply.</>,
              ]} />
              <P>
                We do not transfer your personal data outside India unless the transfer is required to process a payment via a global card network, in which case it is governed by RBI rules.
              </P>
            </Section>

            <Section id="s5" n="05" title="Payments & financial data">
              <P>
                All payments on the Platform are processed by RBI-licensed payment aggregators. PlayIndia is not a banking institution and does not store complete card numbers, CVVs, UPI PINs or net-banking credentials on its own systems.
              </P>
              <P>
                Wallet balances are held in a nodal account governed by RBI’s Prepaid Payment Instruments framework. Settlements to coaches, stores and delivery partners follow weekly cycles documented in the Refund &amp; Payout Policy.
              </P>
            </Section>

            <Section id="s6" n="06" title="Retention">
              <P>We retain data only as long as needed for the purpose it was collected or as required by Indian law:</P>
              <List items={[
                'Account data: while the account is active, and for 24 months after deletion (for fraud / dispute trail).',
                'KYC documents: as required under PMLA — typically 5 years from the end of the business relationship.',
                'Transaction records: 8 years (Companies Act / Income Tax Act).',
                'Marketing preferences: until you change them.',
                'Support tickets & call recordings: 12 months after closure.',
              ]} />
            </Section>

            <Section id="s7" n="07" title="Your rights">
              <P>Under the Digital Personal Data Protection Act 2023, you may, at any time:</P>
              <List items={[
                'Access a copy of the personal data we hold about you.',
                'Correct or update inaccurate data.',
                'Withdraw consent for processing not required for an active service.',
                'Request deletion of your account and associated data (subject to statutory retention).',
                'Nominate another individual to exercise these rights on your behalf in the event of your incapacity or death.',
                'Lodge a complaint with the Data Protection Board of India.',
              ]} />
              <P>
                To exercise any of these rights, write to{' '}
                <a href="mailto:privacy@playindia.com" className="text-saffron font-mono hover:underline">privacy@playindia.com</a>{' '}
                from the email registered with your account. We respond within 30 days.
              </P>
            </Section>

            <Section id="s8" n="08" title="Children & under-18 players">
              <P>
                Players under 18 may use the Platform only with verifiable parental consent, captured at sign-up. Coaches working with under-18 batches go through an additional safeguarding check and are bound by our Child Safety Code. We do not process the data of under-18s for any marketing purpose.
              </P>
            </Section>

            <Section id="s9" n="09" title="Security">
              <P>
                Data in transit is protected by TLS 1.3. Data at rest is encrypted using AES-256. Access to production systems is restricted by role, MFA-gated, and audit-logged. We run quarterly penetration tests and publish an annual security summary to <span className="text-saffron font-mono">/security</span>.
              </P>
              <P>
                No system is unbreakable. If you suspect your account is compromised, write to{' '}
                <a href="mailto:security@playindia.com" className="text-saffron font-mono hover:underline">security@playindia.com</a>{' '}
                immediately and we will lock the account within 1 hour during IST business hours.
              </P>
            </Section>

            <Section id="s10" n="10" title="Changes to this policy">
              <P>
                We update this policy when our practices, the law, or the Platform changes materially. We will notify you at least 14 days before a material change takes effect, via in-app banner and email. Minor edits (typo fixes, restructuring) may be made without notice and are reflected in the "last updated" date at the top of this page.
              </P>
            </Section>

            <Section id="s11" n="11" title="Contact the grievance officer">
              <P>
                In accordance with the IT Act 2000 and the DPDP Act 2023, we have appointed a grievance officer:
              </P>
              <div className="mt-4 card p-5 lg:p-6 not-prose">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ grievance officer</div>
                <div className="font-display text-floodlight text-lg">Ms. Anjali Deshpande</div>
                <div className="mt-3 space-y-1 text-floodlight/80 text-sm">
                  <div>PlayIndia Sports Networks Pvt. Ltd.</div>
                  <div>3rd Floor, Sundar Chambers, Marine Lines</div>
                  <div>Mumbai 400002, Maharashtra, India</div>
                  <div className="pt-2">
                    <a href="mailto:grievance@playindia.com" className="text-saffron hover:underline font-mono">grievance@playindia.com</a>
                  </div>
                  <div>Phone · +91 22 6100 1100 · Mon-Fri · 10:00–18:00 IST</div>
                </div>
              </div>
              <P>
                Acknowledgement within 24 hours, resolution within 15 days from the date of receipt.
              </P>
            </Section>

            {/* Closing line + cross-links */}
            <div className="mt-10 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                / end of policy · v 3.2
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/terms" className="link-athletic text-saffron">Terms of service →</Link>
                <Link href="/refund-policy" className="link-athletic text-saffron">Refund policy →</Link>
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
        <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-saffron shrink-0" />
        <span>{it}</span>
      </li>
    ))}
  </ul>
);

export default PrivacyPage;
