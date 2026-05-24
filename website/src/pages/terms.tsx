import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /terms — Terms of service.
   STADIUM-themed legal page. TOC + clear sections.
   ========================================================================= */

const EFFECTIVE_DATE = '15 January 2026';
const LAST_UPDATED = '04 May 2026';

const TOC = [
  { id: 'a1', n: '01', label: 'Acceptance & eligibility' },
  { id: 'a2', n: '02', label: 'Your account' },
  { id: 'a3', n: '03', label: 'Roles on the Platform' },
  { id: 'a4', n: '04', label: 'Acceptable conduct' },
  { id: 'a5', n: '05', label: 'Bookings & services' },
  { id: 'a6', n: '06', label: 'Payments, fees & taxes' },
  { id: 'a7', n: '07', label: 'Cancellations & refunds' },
  { id: 'a8', n: '08', label: 'Intellectual property' },
  { id: 'a9', n: '09', label: 'User-generated content' },
  { id: 'a10', n: '10', label: 'Suspension & termination' },
  { id: 'a11', n: '11', label: 'Liability & disclaimers' },
  { id: 'a12', n: '12', label: 'Governing law & jurisdiction' },
];

const TermsPage = () => {
  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Terms of service — PlayIndia</title>
        <meta name="description" content="The contract between you and PlayIndia. Eligibility, conduct, payments, IP, liability, jurisdiction." />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Binding contract · please read
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              Terms
              <br />
              of the
              <br />
              <span className="text-saffron">field.</span>
            </h1>
            <p className="lg:col-span-4 text-floodlight/80 text-base leading-relaxed">
              The contract between you and PlayIndia. We have stripped out the corporate fog where we could; the legal teeth that remain are because Indian regulators need them.
            </p>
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
              <div className="mt-6 pt-5 border-t border-line text-xs text-muted leading-relaxed">
                Disputes? Email{' '}
                <a href="mailto:legal@playindia.com" className="text-saffron hover:underline font-mono">legal@playindia.com</a>
              </div>
            </div>
          </aside>

          {/* Sections */}
          <article className="lg:col-span-8 space-y-14">

            <Section id="a1" n="01" title="Acceptance & eligibility">
              <P>
                By creating an account, downloading our app or otherwise using the PlayIndia Platform, you confirm that you have read, understood and agreed to these Terms, our <Link href="/privacy" className="text-saffron hover:underline">Privacy Policy</Link> and our <Link href="/refund-policy" className="text-saffron hover:underline">Refund Policy</Link>. If you do not agree, please do not use the Platform.
              </P>
              <P>
                You may use the Platform if you are at least 18 years old and competent to contract under Indian law. Minors between 13 and 18 may use the Platform only with verifiable consent from a parent or guardian. Persons below 13 may not use the Platform.
              </P>
            </Section>

            <Section id="a2" n="02" title="Your account">
              <P>
                Each individual may hold one account. Your account is for your personal, non-transferable use. You are responsible for the confidentiality of your login credentials and for every action taken under your account.
              </P>
              <List items={[
                'You must provide accurate, current information at sign-up and keep it updated.',
                'You must not share your OTP, password or session token with anyone, including PlayIndia staff.',
                'You agree to notify us immediately if you suspect unauthorised access.',
                'Impersonation, multiple sock-puppet accounts and falsified KYC are grounds for immediate termination.',
              ]} />
            </Section>

            <Section id="a3" n="03" title="Roles on the Platform">
              <P>
                The Platform supports four roles: <strong className="text-floodlight">Player</strong>, <strong className="text-floodlight">Coach</strong>, <strong className="text-floodlight">Store</strong> and <strong className="text-floodlight">Delivery Partner</strong>. A single individual may hold multiple roles under one account. Each role has additional terms (a "Role Annexure") which are presented during onboarding and form part of these Terms.
              </P>
              <P>
                Coaches, Stores and Delivery Partners are independent contractors. PlayIndia is the technology platform that connects them with Players; we are not the employer of any Coach, the seller of any Store’s goods, or the operator of any delivery vehicle.
              </P>
            </Section>

            <Section id="a4" n="04" title="Acceptable conduct">
              <P>The Platform exists for sport. You agree not to:</P>
              <List items={[
                'Harass, abuse, threaten, defame, or discriminate against any other user, including on the basis of gender, caste, religion, language, or sexual orientation.',
                'Post content that is unlawful, obscene, defamatory, infringing, or that promotes match-fixing, doping or other corruption in sport.',
                'Use the Platform to solicit personal favours, run unauthorised gambling, or transact off-platform to evade fees.',
                'Attempt to reverse-engineer, scrape, probe or interfere with the Platform or its underlying infrastructure.',
                'Upload viruses, run automated requests or perform any act intended to compromise the Platform’s availability.',
                'Misrepresent your identity, KYC documents, qualifications, GSTIN or vehicle details.',
              ]} />
              <P>
                Violations are reviewed by our Trust &amp; Safety team. Penalties range from content removal to permanent termination and, in serious cases, referral to law enforcement.
              </P>
            </Section>

            <Section id="a5" n="05" title="Bookings & services">
              <P>
                When you book a coach session, a PlayPoint slot, a tournament entry or a store order, you enter into a contract with the relevant counterparty (the Coach, the Venue, the Tournament Organiser, or the Store). PlayIndia is a facilitator of these contracts.
              </P>
              <P>
                We make commercially reasonable efforts to ensure listed availability, pricing and quality are accurate, but we do not warrant outcomes. Concrete issues are governed by the Cancellation &amp; Refund terms below.
              </P>
            </Section>

            <Section id="a6" n="06" title="Payments, fees & taxes">
              <P>
                All payments on the Platform are denominated in Indian Rupees (₹) and processed through RBI-licensed payment aggregators. PlayIndia charges a platform fee, disclosed transparently at the point of transaction. GST is added where applicable; TDS is deducted from Coach, Store and Delivery payouts in accordance with the Income Tax Act, 1961.
              </P>
              <P>
                Payouts to Coaches, Stores and Delivery Partners follow weekly cycles, with settlement reports available in the dashboard. Wallet balances are non-interest bearing.
              </P>
            </Section>

            <Section id="a7" n="07" title="Cancellations & refunds">
              <P>
                Cancellation timelines and refund eligibility differ by product (coach session, PlayPoint, tournament entry, store order, wallet credit). The complete schedule is published at <Link href="/refund-policy" className="text-saffron hover:underline">/refund-policy</Link> and incorporated by reference into these Terms.
              </P>
            </Section>

            <Section id="a8" n="08" title="Intellectual property">
              <P>
                All software, design, graphics, trademarks ("PlayIndia", the floodlit-P mark, "PlayPoints", "TeamUp India"), copy and other materials on the Platform are owned by PlayIndia Sports Networks Pvt. Ltd. or licensed to us. No portion of the Platform may be copied, modified, distributed, scraped or reverse-engineered without our prior written consent.
              </P>
              <P>
                You retain ownership of any content you post (reviews, photos, video clips). By posting, you grant PlayIndia a non-exclusive, worldwide, royalty-free, sub-licensable licence to host, display, reproduce and adapt that content for the purpose of operating and promoting the Platform.
              </P>
            </Section>

            <Section id="a9" n="09" title="User-generated content">
              <P>
                We do not pre-moderate every post. We rely on a combination of automated checks, community reports and human review. Content that violates Section 04 (Acceptable Conduct) is taken down upon valid report; takedown is typically within 36 hours, faster for child-safety reports.
              </P>
              <P>
                Reviews on coaches and stores are tied to verified bookings or orders. We may remove reviews that appear coordinated, off-topic or in violation of Indian defamation law.
              </P>
            </Section>

            <Section id="a10" n="10" title="Suspension & termination">
              <P>
                You may close your account from Settings → Account at any time. KYC and transaction records are retained for the statutory period (see Privacy Policy, Section 06).
              </P>
              <P>
                We may suspend or terminate your account, with or without notice, if you breach these Terms, if your account is implicated in fraud, or if we are required to do so by a regulator or court order. Pending payouts and wallet balances are settled within 30 days of termination, subject to any open disputes.
              </P>
            </Section>

            <Section id="a11" n="11" title="Liability & disclaimers">
              <P>
                The Platform is provided "as is" and "as available". To the maximum extent permitted by law, PlayIndia disclaims all warranties — express or implied — including merchantability, fitness for a particular purpose, and non-infringement.
              </P>
              <P>
                Sport carries inherent physical risk. You participate at your own risk and are responsible for your own medical fitness, equipment safety and adherence to venue rules. PlayIndia is not liable for injuries sustained during play except where directly caused by our gross negligence.
              </P>
              <P>
                In no event shall PlayIndia’s aggregate liability to you exceed the higher of (a) ₹10,000, or (b) the amount you have paid to PlayIndia as platform fees in the 90 days preceding the event giving rise to the claim.
              </P>
            </Section>

            <Section id="a12" n="12" title="Governing law & jurisdiction">
              <P>
                These Terms are governed by the laws of the Republic of India. Any dispute arising out of or in connection with these Terms is subject to the exclusive jurisdiction of the courts at <strong className="text-floodlight">Mumbai, Maharashtra</strong>.
              </P>
              <P>
                Before approaching a court, the parties agree to attempt resolution through the grievance channel set out in our Privacy Policy and, failing that, through arbitration by a sole arbitrator under the Arbitration and Conciliation Act, 1996. The seat of arbitration shall be Mumbai; the language shall be English.
              </P>

              <div className="mt-6 card p-5 lg:p-6 not-prose">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ registered office</div>
                <div className="font-display text-floodlight text-lg">PlayIndia Sports Networks Pvt. Ltd.</div>
                <div className="mt-3 space-y-1 text-floodlight/80 text-sm">
                  <div>3rd Floor, Sundar Chambers, Marine Lines</div>
                  <div>Mumbai 400002, Maharashtra, India</div>
                  <div>CIN · U74999MH2025PTC123456</div>
                  <div className="pt-2">
                    <a href="mailto:legal@playindia.com" className="text-saffron hover:underline font-mono">legal@playindia.com</a>
                  </div>
                </div>
              </div>
            </Section>

            <div className="mt-10 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                / end of terms · v 3.2
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/privacy" className="link-athletic text-saffron">Privacy policy →</Link>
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
        <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
        <span>{it}</span>
      </li>
    ))}
  </ul>
);

export default TermsPage;
