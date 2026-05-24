import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

/* =========================================================================
   /coaches/[id] — coach detail page.
   Hero strip with persona + KYC + rate, Hinglish bio, 7-day schedule grid,
   reviews from past students, sticky booking widget, similar coaches.
   The route reads `id` from the query but renders the same hardcoded coach
   for any id (single demo profile by design).
   ========================================================================= */

type Slot = { time: string; status: 'free' | 'booked' | 'pencil' };
type DayBlock = { label: string; date: string; slots: Slot[] };

const COACH = {
  name: 'Aarav Mehta',
  handle: '@aarav.bats',
  sport: 'Cricket',
  skill: 'Right-arm seam · Top-order bat',
  speciality: 'Power-hitting · Yorker drills',
  experience: 11,
  rate: 850,
  rating: 4.9,
  reviews: 187,
  area: 'Shivaji Park, Dadar W',
  verified: true,
  seed: 'Aarav',
  bio: `Ranji probable, 2019-20 season. Coaches U-14 to adults at Shivaji Park weekday mornings and weekend academy at MIG Club. Bahut focus net discipline pe — first 20 mins shadow, then tape ball, then leather. Pehla session free. Vibe na lage to refund, koi sawal nahi.`,
  longBio: `Coaching ka asli kaam ground pe hota hai, lecture mein nahi. Mera batch ka rule simple hai: aaye on time, kit le ke aaye, aur seekhne ke liye open mind le ke aaye. Senior boys ke liye match-sim sessions Sundays. Juniors ke liye fundamentals — grip, stance, footwork — Mondays se Wednesdays. Parents ko WhatsApp update jaata hai every Friday with session notes + 2 short clips of progress.`,
  badges: ['Academy mode', 'Video review', 'Junior pathway', 'KYC · Aadhaar + face'],
  career: [
    { y: '2024', what: 'Coach · MIG Club Bandra · U-14 batch lead' },
    { y: '2022', what: 'Asst coach · Shivaji Park academy' },
    { y: '2019', what: 'Mumbai Ranji probable · Wankhede camp' },
    { y: '2017', what: 'Captain · MU cricket team · Inter-uni gold' },
  ],
};

const SCHEDULE: DayBlock[] = [
  {
    label: 'Mon', date: '02 Jun', slots: [
      { time: '06:00 AM', status: 'booked' },
      { time: '07:00 AM', status: 'free' },
      { time: '06:00 PM', status: 'free' },
      { time: '07:00 PM', status: 'free' },
    ],
  },
  {
    label: 'Tue', date: '03 Jun', slots: [
      { time: '06:00 AM', status: 'free' },
      { time: '07:00 PM', status: 'free' },
      { time: '08:00 PM', status: 'free' },
      { time: '09:00 PM', status: 'pencil' },
    ],
  },
  {
    label: 'Wed', date: '04 Jun', slots: [
      { time: '06:00 AM', status: 'booked' },
      { time: '07:00 AM', status: 'booked' },
      { time: '06:00 PM', status: 'free' },
      { time: '07:00 PM', status: 'free' },
    ],
  },
  {
    label: 'Thu', date: '05 Jun', slots: [
      { time: '06:00 AM', status: 'free' },
      { time: '07:00 AM', status: 'free' },
      { time: '07:00 PM', status: 'booked' },
      { time: '08:00 PM', status: 'free' },
    ],
  },
  {
    label: 'Fri', date: '06 Jun', slots: [
      { time: '06:00 AM', status: 'booked' },
      { time: '06:00 PM', status: 'pencil' },
      { time: '07:00 PM', status: 'free' },
      { time: '08:00 PM', status: 'free' },
    ],
  },
  {
    label: 'Sat', date: '07 Jun', slots: [
      { time: '07:00 AM', status: 'free' },
      { time: '08:00 AM', status: 'free' },
      { time: '04:00 PM', status: 'booked' },
      { time: '05:00 PM', status: 'free' },
    ],
  },
  {
    label: 'Sun', date: '08 Jun', slots: [
      { time: '07:00 AM', status: 'free' },
      { time: '08:00 AM', status: 'booked' },
      { time: '09:00 AM', status: 'booked' },
      { time: '04:00 PM', status: 'free' },
    ],
  },
];

const REVIEWS = [
  {
    by: 'Rohan Patil', when: '4 days ago', stars: 5, seed: 'Rohan',
    body: 'Tactics par bahut focus karte hain. Pehle session mein hi mera stance theek kara, batting average 12 se 28 ho gaya last 4 matches mein. Strongly recommend for serious players.',
  },
  {
    by: 'Mehek Iyer', when: '1 week ago', stars: 5, seed: 'Mehek',
    body: 'Aarav coach ne mere bowling action ka video record kiya, frame-by-frame samjhaya. Pehli baar laga ki actual analysis ho rahi hai. Worth every rupee.',
  },
  {
    by: 'Siddharth Joshi', when: '2 weeks ago', stars: 4, seed: 'Siddharth',
    body: 'Drills tough hain par fair. Yorker session ke baad pair dukh raha tha 2 din, par result dikh raha hai. Punctual, no time waste.',
  },
  {
    by: 'Anaya Kapoor', when: '3 weeks ago', stars: 5, seed: 'Anaya',
    body: 'Juniors ke saath bahut patience rakhte hain. Parent group pe weekly update aata hai with clips — bilkul transparent. Mera beta ab confidence se khel raha hai.',
  },
];

const SIMILAR = [
  { name: 'Vikram Joshi', sport: 'Cricket · Spin', rate: 800, rating: 4.9, seed: 'Vikram', id: 'vikram-joshi' },
  { name: 'Imran Khan', sport: 'Football · Defending', rate: 900, rating: 4.8, seed: 'Imran', id: 'imran-khan' },
  { name: 'Rohit Kamble', sport: 'Kabaddi · Raiding', rate: 500, rating: 4.9, seed: 'Rohit', id: 'rohit-kamble' },
];

const CoachDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [picked, setPicked] = useState<{ day: string; date: string; time: string } | null>(null);

  const total = useMemo(() => (picked ? COACH.rate : 0), [picked]);

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>{COACH.name} — Coach · PlayIndia</title>
        <meta
          name="description"
          content={`Book a session with ${COACH.name} — KYC-verified ${COACH.sport} coach in ${COACH.area}. ₹${COACH.rate}/hour. ${COACH.rating}★ from ${COACH.reviews} students.`}
        />
      </Head>

      <HeroStrip />
      <div className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-12">
            <AboutSection />
            <ScheduleGrid picked={picked} setPicked={setPicked} />
            <ReviewsSection />
          </div>
          <aside className="lg:col-span-4 space-y-6">
            <BookingWidget picked={picked} total={total} />
            <SimilarCoaches />
          </aside>
        </div>
      </div>
      <ClosingCTA />
      <Breadcrumb id={String(id || COACH.handle.replace('@', ''))} />
    </div>
  );
};

/* ── Hero strip ──────────────────────────────────────────────────────── */
const HeroStrip: React.FC = () => (
  <section className="relative overflow-hidden border-b border-line">
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=2400&q=85"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-25 scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-base/30 via-base/65 to-base/95" />
    </div>
    <div className="floodlight absolute inset-0" aria-hidden="true" />
    <div className="pitch-grid absolute inset-0 opacity-25" aria-hidden="true" />
    <div className="grain absolute inset-0" aria-hidden="true" />

    <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-12 lg:pt-16 pb-12 lg:pb-16">
      <Link href="/coaches" className="link-athletic text-floodlight inline-flex items-center gap-2 mb-8">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M19 12H5m6 6-6-6 6-6" />
        </svg>
        All coaches
      </Link>

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Persona */}
        <div className="lg:col-span-4">
          <div className="relative inline-block">
            <img
              src={`https://api.dicebear.com/9.x/personas/svg?seed=${COACH.seed}&backgroundColor=ffffff`}
              alt={COACH.name}
              className="w-full max-w-[300px] rounded-3xl border border-line bg-surface shadow-xl"
            />
            {COACH.verified && (
              <span
                className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-lime border-4 border-base flex items-center justify-center"
                title="KYC verified"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-base" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="m5 12 5 5 9-11" />
                </svg>
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3 flex items-center gap-2">
            <span className="chip-dot" />
            Available this week · pehla session free
          </div>
          <h1 className="display-tight text-floodlight text-5xl lg:text-6xl rise-in">
            {COACH.name}.
          </h1>
          <div className="mt-3 font-mono text-sm uppercase tracking-[0.16em] text-muted">
            {COACH.handle} · {COACH.area}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="chip"><span className="chip-dot" /> KYC verified</span>
            <span className="chip text-floodlight">{COACH.sport}</span>
            <span className="chip text-floodlight">{COACH.skill}</span>
            <span className="chip text-floodlight">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-saffron" fill="currentColor">
                <path d="M12 2 14.9 8.6 22 9.3l-5.4 4.7 1.7 7L12 17.3 5.7 21l1.7-7L2 9.3l7.1-.7L12 2Z" />
              </svg>
              {COACH.rating.toFixed(1)} ({COACH.reviews})
            </span>
          </div>

          <div className="mt-7 grid sm:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
            <div className="bg-surface p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Per hour</div>
              <div className="mt-2 font-display tnum text-floodlight text-3xl lg:text-4xl leading-none">
                ₹ {COACH.rate.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="bg-surface p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Experience</div>
              <div className="mt-2 font-display tnum text-floodlight text-3xl lg:text-4xl leading-none">
                {COACH.experience}<span className="text-muted text-lg ml-1">yrs</span>
              </div>
            </div>
            <div className="bg-surface p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Speciality</div>
              <div className="mt-2 font-display text-floodlight text-base lg:text-lg leading-tight">
                {COACH.speciality}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#schedule" className="btn-lime !py-3.5 !px-6">
              Book session
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
            <Link href="/player/chat" className="btn-ghost !py-3.5 !px-6">
              Message
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── About section ───────────────────────────────────────────────────── */
const AboutSection: React.FC = () => (
  <section>
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ about</div>
    <h2 className="display text-floodlight text-4xl lg:text-5xl mb-6">
      Coach <span className="text-saffron">ka style</span>.
    </h2>
    <p className="text-floodlight/85 text-lg leading-relaxed mb-5">{COACH.bio}</p>
    <p className="text-floodlight/75 text-base leading-relaxed mb-7">{COACH.longBio}</p>

    <div className="flex flex-wrap gap-2 mb-8">
      {COACH.badges.map((b) => (
        <span key={b} className="px-3 py-1.5 rounded-full bg-surface border border-line text-xs font-mono uppercase tracking-[0.14em] text-floodlight">
          {b}
        </span>
      ))}
    </div>

    <div className="card p-6 lg:p-7">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-5">/ career notes</div>
      <ul className="space-y-3">
        {COACH.career.map((c) => (
          <li key={c.y} className="flex items-start gap-4 pb-3 border-b border-line/60 last:border-0 last:pb-0">
            <span className="font-display tnum text-saffron text-lg w-16 flex-shrink-0">{c.y}</span>
            <span className="text-floodlight/85 text-sm leading-relaxed pt-0.5">{c.what}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ── Schedule grid (7-day, click to pick slot) ──────────────────────── */
const ScheduleGrid: React.FC<{
  picked: { day: string; date: string; time: string } | null;
  setPicked: (p: { day: string; date: string; time: string } | null) => void;
}> = ({ picked, setPicked }) => (
  <section id="schedule">
    <div className="flex items-end justify-between gap-4 mb-6 flex-wrap">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ schedule</div>
        <h2 className="display text-floodlight text-4xl lg:text-5xl">
          Slot <span className="text-saffron">pakad lo</span>.
        </h2>
      </div>
      <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-[0.16em] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-pitch" /> Free
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-saffron" /> Pencil
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-muted" /> Booked
        </span>
      </div>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {SCHEDULE.map((d) => (
        <div key={d.label} className="card p-3.5 lg:p-4">
          <div className="text-center pb-3 mb-3 border-b border-line">
            <div className="font-display text-floodlight text-lg uppercase">{d.label}</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mt-0.5">{d.date}</div>
          </div>
          <div className="space-y-1.5">
            {d.slots.map((s) => {
              const isPicked = picked?.day === d.label && picked?.time === s.time;
              const base = 'w-full text-left text-[11px] font-mono uppercase tracking-[0.08em] px-2 py-1.5 rounded border transition-all';
              if (s.status === 'booked') {
                return (
                  <button key={s.time} disabled className={`${base} border-line/60 bg-base/50 text-muted line-through cursor-not-allowed`}>
                    {s.time}
                  </button>
                );
              }
              if (isPicked) {
                return (
                  <button key={s.time} onClick={() => setPicked(null)} className={`${base} border-floodlight bg-floodlight text-lime`}>
                    {s.time} ✓
                  </button>
                );
              }
              const tone = s.status === 'free'
                ? 'border-pitch/40 bg-surface text-floodlight hover:bg-pitch/10 hover:border-pitch'
                : 'border-saffron/40 bg-surface text-floodlight hover:bg-saffron/10 hover:border-saffron';
              return (
                <button
                  key={s.time}
                  onClick={() => setPicked({ day: d.label, date: d.date, time: s.time })}
                  className={`${base} ${tone}`}
                >
                  {s.time}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>

    <div className="mt-4 text-[11px] font-mono uppercase tracking-[0.16em] text-muted">
      Times shown in IST · Shivaji Park courtyard · pehla session free
    </div>
  </section>
);

/* ── Reviews ─────────────────────────────────────────────────────────── */
const ReviewsSection: React.FC = () => (
  <section>
    <div className="flex items-end justify-between gap-4 mb-7 flex-wrap">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ honest reviews</div>
        <h2 className="display text-floodlight text-4xl lg:text-5xl">
          Students <span className="text-saffron">bol rahe</span>.
        </h2>
      </div>
      <div className="inline-flex items-center gap-2 text-sm">
        <span className="font-display tnum text-floodlight text-3xl">{COACH.rating.toFixed(1)}</span>
        <span className="text-muted font-mono uppercase tracking-[0.14em] text-xs">
          {COACH.reviews} verified
        </span>
      </div>
    </div>
    <div className="grid sm:grid-cols-2 gap-4">
      {REVIEWS.map((r) => (
        <article key={r.by} className="card p-5 lg:p-6">
          <div className="flex items-center gap-3">
            <img
              src={`https://api.dicebear.com/9.x/personas/svg?seed=${r.seed}&backgroundColor=ffffff`}
              alt={r.by}
              className="w-11 h-11 rounded-xl border border-line bg-surface-2"
            />
            <div className="flex-1 min-w-0">
              <div className="font-display text-floodlight text-base leading-tight">{r.by}</div>
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted mt-0.5">{r.when}</div>
            </div>
            <div className="font-mono text-sm text-saffron">{'★'.repeat(r.stars)}<span className="text-muted">{'★'.repeat(5 - r.stars)}</span></div>
          </div>
          <p className="mt-4 text-floodlight/85 text-sm leading-relaxed">{r.body}</p>
        </article>
      ))}
    </div>
  </section>
);

/* ── Sticky booking widget ───────────────────────────────────────────── */
const BookingWidget: React.FC<{
  picked: { day: string; date: string; time: string } | null;
  total: number;
}> = ({ picked, total }) => (
  <div className="lg:sticky lg:top-24">
    <div className="card p-6 relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-lime/15 blur-3xl rounded-full" />
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">
        / your selection
      </div>

      {picked ? (
        <div className="space-y-4">
          <div className="space-y-1">
            <div className="font-display text-floodlight text-2xl">
              {picked.day}, {picked.date}
            </div>
            <div className="font-mono text-sm text-saffron">{picked.time} IST · 60 min</div>
          </div>
          <div className="h-px bg-line" />
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between text-floodlight/80">
              <span>Session fee</span>
              <span className="font-mono tnum">₹ {total.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex items-center justify-between text-floodlight/80">
              <span>Platform fee</span>
              <span className="font-mono tnum">₹ 0</span>
            </div>
            <div className="flex items-center justify-between text-pitch">
              <span>Pehla session discount</span>
              <span className="font-mono tnum">− ₹ {total.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div className="h-px bg-line" />
          <div className="flex items-end justify-between">
            <span className="font-display text-floodlight uppercase">Total</span>
            <span className="font-display text-saffron tnum text-3xl">₹ 0</span>
          </div>
          <button className="btn-lime !w-full justify-center !py-3.5">
            Confirm booking
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
          <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted text-center">
            Free cancel up to 6 hours before
          </p>
        </div>
      ) : (
        <div className="text-center py-6">
          <svg viewBox="0 0 24 24" className="w-12 h-12 mx-auto text-muted mb-3" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <div className="font-display text-floodlight text-lg">Pick a slot above</div>
          <div className="text-sm text-muted mt-2">
            Schedule mein time pakad lo. Total yahaan dikh jaayega.
          </div>
        </div>
      )}
    </div>
  </div>
);

/* ── Similar coaches ─────────────────────────────────────────────────── */
const SimilarCoaches: React.FC = () => (
  <div className="card p-6">
    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-5">
      / similar coaches
    </div>
    <div className="space-y-4">
      {SIMILAR.map((s) => (
        <Link
          key={s.id}
          href={`/coaches/${s.id}`}
          className="flex items-center gap-3 group pb-4 border-b border-line/60 last:border-0 last:pb-0"
        >
          <img
            src={`https://api.dicebear.com/9.x/personas/svg?seed=${s.seed}&backgroundColor=ffffff`}
            alt={s.name}
            className="w-12 h-12 rounded-xl border border-line bg-surface-2 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="font-display text-floodlight text-sm group-hover:text-saffron transition-colors truncate">
              {s.name}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted mt-0.5">
              {s.sport}
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="font-mono tnum text-floodlight text-sm">₹ {s.rate}</div>
            <div className="text-[10px] font-mono text-muted mt-0.5">{s.rating}★</div>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

/* ── Closing CTA ─────────────────────────────────────────────────────── */
const ClosingCTA: React.FC = () => (
  <section className="relative bg-base border-t border-line overflow-hidden">
    <div className="floodlight absolute inset-0" aria-hidden="true" />
    <div className="relative max-w-5xl mx-auto px-5 lg:px-8 py-20 lg:py-28 text-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-5">/ practice begins</div>
      <h2 className="display text-floodlight text-4xl lg:text-5xl">
        Pehla session
        <br />
        <span className="text-saffron">free hai.</span>
      </h2>
      <p className="mt-6 text-floodlight/80 text-base max-w-xl mx-auto">
        Vibe na lage to refund. Coach na pasand ho to doosra try kar. Field pe milte hain.
      </p>
      <div className="mt-9 inline-flex flex-wrap items-center justify-center gap-3">
        <a href="#schedule" className="btn-lime !py-4 !px-7">
          Book this coach
        </a>
        <Link href="/coaches" className="btn-ghost !py-4 !px-7">
          Browse more coaches
        </Link>
      </div>
    </div>
  </section>
);

/* ── Breadcrumb (hidden footer aid, shows current id) ───────────────── */
const Breadcrumb: React.FC<{ id: string }> = ({ id }) => (
  <div className="bg-surface border-t border-line">
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
      Home / Coaches / <span className="text-floodlight">{id}</span>
    </div>
  </div>
);

export default CoachDetailPage;
