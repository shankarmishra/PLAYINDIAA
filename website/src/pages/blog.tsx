import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/* =========================================================================
   /blog — Blog landing.
   Featured post + grid of 6 article cards (Indian sports topics).
   ========================================================================= */

const FEATURED = {
  category: 'Long read',
  title: 'How PKL changed kabaddi — and what it means for India’s next bench sport',
  excerpt:
    'A decade after the Pro Kabaddi League launched, the sport that families ignored is on prime-time TV. We unpack the playbook — TV rights, school programs, regional team identity — and ask which sport could be next. Pickleball is the obvious bet. Carrom isn’t crazy.',
  author: { name: 'Saurav Mehra', role: 'Editor', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Saurav&backgroundColor=1c2238' },
  date: '20 May 2026',
  read: '8 min read',
  img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2400&q=85',
};

const POSTS = [
  {
    category: 'Fields & venues',
    title: 'Mumbai’s 12 hidden cricket grounds — the ones not on Cricbuzz',
    excerpt:
      'Beyond Shivaji Park and MIG Club, the city hides pitches you can book for ₹400 an hour. We walked twelve of them in two weekends.',
    author: { name: 'Priya Kulkarni', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Priya&backgroundColor=1c2238' },
    date: '17 May 2026',
    read: '6 min',
    img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=85',
    accent: 'lime',
  },
  {
    category: 'Equipment',
    title: 'Why every Indian student should pick up pickleball this year',
    excerpt:
      'Low-impact, low-cost, addictive in 20 minutes. A small wooden paddle and a ₹150 ball is your entire kit. Here’s why colleges are quietly building courts.',
    author: { name: 'Imran Sheikh', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Imran&backgroundColor=1c2238' },
    date: '14 May 2026',
    read: '5 min',
    img: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1600&q=85',
    accent: 'saffron',
  },
  {
    category: 'Coaching',
    title: 'The Khar Gym method — how a 70-year-old coach builds Mumbai pacers',
    excerpt:
      'Inside the routine: 4am wake-ups, sand-pit overs, no video review until age 14. The science doesn’t agree with all of it. The pacers don’t care.',
    author: { name: 'Aarav Bhatia', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Aarav&backgroundColor=1c2238' },
    date: '11 May 2026',
    read: '9 min',
    img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1600&q=85',
    accent: 'lime',
  },
  {
    category: 'Industry',
    title: 'India’s sports-tech took ₹2,800 Cr in 2025 — where did it actually go?',
    excerpt:
      'We pulled every disclosed round, ranked by sport, by city, by stage. The headline number is fantasy cricket. The growth story isn’t.',
    author: { name: 'Mehek Joshi', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Mehek&backgroundColor=1c2238' },
    date: '07 May 2026',
    read: '11 min',
    img: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=1600&q=85',
    accent: 'saffron',
  },
  {
    category: 'Athletes',
    title: 'Marine Lines to Wimbledon qualifiers — Diya Ramesh on the unglamorous miles',
    excerpt:
      'A profile of the 17-year-old who trained on the Cooperage clay courts before anyone was watching. The road wasn’t cinematic. It was a 5:30am autoride, six days a week, for nine years.',
    author: { name: 'Saurav Mehra', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Saurav&backgroundColor=1c2238' },
    date: '03 May 2026',
    read: '7 min',
    img: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1600&q=85',
    accent: 'lime',
  },
  {
    category: 'Product',
    title: 'How we built coach availability without breaking 6am batch chaos',
    excerpt:
      'The engineering problem behind a simple-looking calendar slot. Time-zones, daylight changes (yes really), and the 23 ways a coach cancels last minute.',
    author: { name: 'PlayIndia Engineering', img: 'https://api.dicebear.com/9.x/personas/svg?seed=Engineering&backgroundColor=1c2238' },
    date: '29 Apr 2026',
    read: '8 min',
    img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1600&q=85',
    accent: 'lime',
  },
];

const CATEGORIES = ['All', 'Long read', 'Fields & venues', 'Equipment', 'Coaching', 'Industry', 'Athletes', 'Product'];

const BlogPage = () => {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? POSTS : POSTS.filter((p) => p.category === active);

  return (
    <div className="bg-base text-floodlight">
      <Head>
        <title>Field notes — the PlayIndia blog</title>
        <meta name="description" content="Long reads, founder essays, athlete profiles and product notes from PlayIndia. Indian sports, written in long form." />
      </Head>

      {/* ── Hero / featured ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-12 lg:pb-16">
          <div className="chip mb-7">
            <span className="chip-dot" />
            Field notes · weekly long reads
          </div>
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
            <h1 className="lg:col-span-8 display-tight text-floodlight text-6xl lg:text-9xl leading-[0.85]">
              Stories
              <br />
              from the
              <br />
              <span className="text-saffron">pitch</span>.
            </h1>
            <p className="lg:col-span-4 text-floodlight/85 text-lg leading-relaxed">
              Reportage, essays, profiles and product notes. No 6-headline listicles. No SEO bait. Just things we wished someone had written when we started in Indian sport.
            </p>
          </div>

          {/* Featured */}
          <Link href="#" className="group block card overflow-hidden">
            <div className="grid lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src={FEATURED.img}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-base/40 via-transparent to-transparent lg:from-transparent lg:to-base/40" />
                <div className="absolute top-5 left-5">
                  <span className="chip bg-lime/15 border-lime/40 text-saffron">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                    featured
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5 p-7 lg:p-10 flex flex-col justify-center">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">
                  / {FEATURED.category}
                </div>
                <h2 className="font-display text-floodlight text-3xl lg:text-4xl leading-tight group-hover:text-saffron transition-colors">
                  {FEATURED.title}
                </h2>
                <p className="mt-4 text-floodlight/75 text-[15px] leading-relaxed">{FEATURED.excerpt}</p>

                <div className="mt-7 pt-5 border-t border-line flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={FEATURED.author.img} alt="" loading="lazy" className="w-10 h-10 rounded-full border border-line object-cover" />
                    <div>
                      <div className="text-sm text-floodlight">{FEATURED.author.name}</div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{FEATURED.author.role}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{FEATURED.date}</div>
                    <div className="font-mono text-[10px] text-saffron tnum">{FEATURED.read}</div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── Filter chips ──────────────────────────────────────────────── */}
      <section className="relative bg-base border-t border-line">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 lg:py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron">/ filter</div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                    active === c
                      ? 'bg-lime text-base border-lime'
                      : 'bg-base text-floodlight border-line hover:border-lime'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Grid ──────────────────────────────────────────────────────── */}
      <section className="relative bg-base">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pb-20 lg:pb-28">
          {filtered.length === 0 ? (
            <div className="card p-12 text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-2">/ empty bench</div>
              <p className="text-floodlight/75">No posts in this category yet. Hit "All" to see everything.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p, i) => (
                <Link key={i} href="#" className="card overflow-hidden group flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={p.img}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-base/70 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.22em] border bg-base/70 backdrop-blur"
                        style={{
                          color: p.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)',
                          borderColor: p.accent === 'lime' ? 'rgba(202,255,51,0.4)' : 'rgba(255,107,53,0.4)',
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: p.accent === 'lime' ? 'var(--color-lime)' : 'var(--color-saffron)' }}
                        />
                        {p.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-floodlight text-xl leading-tight group-hover:text-saffron transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-floodlight/70 text-sm leading-relaxed line-clamp-3">{p.excerpt}</p>
                    <div className="mt-auto pt-5 border-t border-line flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <img src={p.author.img} alt="" loading="lazy" className="w-7 h-7 rounded-full border border-line object-cover" />
                        <span className="text-floodlight/80">{p.author.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-mono uppercase tracking-[0.18em] text-muted">{p.date}</div>
                        <div className="font-mono tnum text-saffron">{p.read}</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Newsletter strip */}
          <div className="mt-16 card p-7 lg:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ subscribe</div>
              <h3 className="font-display text-floodlight text-3xl lg:text-4xl leading-tight">
                One long read a week.
                <br />
                <span className="text-saffron">No fillers.</span>
              </h3>
              <p className="mt-4 text-floodlight/75 text-base leading-relaxed max-w-xl">
                Saturday mornings, your inbox. Long-form on Indian sport. No promotional emails. Unsubscribe in one tap.
              </p>
            </div>
            <form
              className="lg:col-span-5 flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscribed (mock). Real signup uses the wallet email.');
              }}
            >
              <input
                type="email"
                required
                placeholder="you@playindia.com"
                className="flex-1 rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3.5 focus:outline-none focus:border-lime focus:ring-2 focus:ring-lime/30 transition"
              />
              <button type="submit" className="btn-lime !py-3.5 justify-center">
                Subscribe
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
