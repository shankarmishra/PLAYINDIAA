import React from 'react';
import Head from 'next/head';
import CoachLayout from '../../components/CoachLayout';

const MODULES = [
  {
    code: 'M1',
    sport: 'Cricket',
    title: 'Net session twin',
    blurb: 'Bowling line + length heatmaps, batsman footwork capture, replay every ball in a 3D arena.',
    skills: ['Batting', 'Bowling', 'Field setting'],
    tier: 'Beginner → Expert',
    accent: 'from-saffron/20 to-saffron/0',
  },
  {
    code: 'M2',
    sport: 'Football',
    title: 'Touch & turn studio',
    blurb: 'First-touch tracking, half-turn drills, set-piece blackboard with player chess moves.',
    skills: ['Dribble', 'Shot', 'Pass weight'],
    tier: 'Beginner → Expert',
    accent: 'from-pitch/20 to-pitch/0',
  },
  {
    code: 'M3',
    sport: 'Tennis',
    title: 'Baseline rally lab',
    blurb: 'Serve toss capture, kick-spin trail visualiser, two-on-one rally machine drills.',
    skills: ['Serve', 'Groundstroke', 'Volley'],
    tier: 'Beginner → Expert',
    accent: 'from-floodlight/15 to-floodlight/0',
  },
  {
    code: 'M4',
    sport: 'Badminton',
    title: 'Net & smash booth',
    blurb: 'Wrist snap analyser for smash, shadow-court drills, doubles rotation simulator.',
    skills: ['Serve', 'Smash', 'Net play'],
    tier: 'Beginner → Expert',
    accent: 'from-saffron/20 to-saffron/0',
  },
];

const USAGE = [
  { module: 'Cricket · Net session twin',  students: 86, sessions: 1240, avgMin: 42, rating: 4.2 },
  { module: 'Football · Touch & turn',     students: 72, sessions: 980,  avgMin: 38, rating: 4.7 },
  { module: 'Tennis · Baseline rally',     students: 64, sessions: 870,  avgMin: 35, rating: 4.0 },
  { module: 'Badminton · Net & smash',     students: 58, sessions: 750,  avgMin: 40, rating: 4.5 },
];

const Coach3DModulesPage = () => {
  return (
    <CoachLayout title="3D modules — Coach panel" description="Immersive 3D training modules for coaches">
      <Head>
        <title>3D modules — Coach panel</title>
      </Head>

      <section className="relative overflow-hidden border-b border-line">
        <div className="floodlight absolute inset-0" aria-hidden="true" />
        <div className="pitch-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ coach · 3d modules</div>
          <h1 className="display-tight text-floodlight text-4xl lg:text-6xl leading-[0.92]">
            Immersive<br /><span className="text-saffron">training.</span>
          </h1>
          <p className="mt-5 text-floodlight/70 text-base max-w-xl">
            Drop your athletes into a 3D rendition of the actual session. Capture form, replay touches, build a feedback loop that classroom coaching can't.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ catalogue · 04 modules</div>
            <div className="grid sm:grid-cols-2 gap-4">
              {MODULES.map((m) => (
                <article key={m.code} className="card p-6 relative overflow-hidden group">
                  <div className={`absolute inset-0 bg-gradient-to-br ${m.accent} opacity-0 group-hover:opacity-100 transition-opacity`} aria-hidden="true" />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{m.code} · {m.sport}</span>
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-saffron">Live</span>
                    </div>
                    <h3 className="mt-3 font-display text-floodlight text-xl leading-tight">{m.title}</h3>
                    <p className="mt-2 text-floodlight/70 text-sm leading-relaxed">{m.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {m.skills.map((s) => (
                        <span key={s} className="text-[10px] font-mono uppercase tracking-[0.16em] px-2 py-1 rounded-full border border-line text-floodlight/80">{s}</span>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-line flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em]">
                      <span className="text-muted">{m.tier}</span>
                      <button className="text-saffron hover:underline">Launch →</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ why this matters</div>
              <ul className="space-y-3 text-sm text-floodlight/85 leading-relaxed">
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Athletes engage 3× longer than chalk-talk reviews</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Frame-perfect analytics, not eyeball estimates</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Replay-driven feedback — fix form on the spot</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Run sessions even when it pours in July</li>
                <li className="flex gap-2.5"><span className="text-saffron">→</span> Higher retention — parents see the receipts</li>
              </ul>
            </div>

            <div className="card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ adoption · last 30 days</div>
              <Bar label="Students on 3D modules" value={245} max={300} />
              <Bar label="Engagement uplift" value={32} max={50} suffix="%" />
              <Bar label="Skill improvement" value={42} max={50} suffix="%" />
            </div>
          </aside>
        </div>

        <div className="mt-14">
          <div className="flex items-baseline justify-between mb-5">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-1">/ usage report</div>
              <h2 className="display text-floodlight text-2xl lg:text-3xl">Module-by-module breakdown.</h2>
            </div>
            <button className="link-athletic text-saffron text-[10px]">Export CSV</button>
          </div>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-surface/60 border-b border-line">
                  <tr className="text-left font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <th className="px-5 py-3.5">Module</th>
                    <th className="px-5 py-3.5">Students</th>
                    <th className="px-5 py-3.5">Sessions</th>
                    <th className="px-5 py-3.5">Avg. time</th>
                    <th className="px-5 py-3.5">Rating</th>
                    <th className="px-5 py-3.5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {USAGE.map((row) => (
                    <tr key={row.module} className="text-sm hover:bg-surface/40 transition-colors">
                      <td className="px-5 py-4 font-display text-floodlight text-base">{row.module}</td>
                      <td className="px-5 py-4 font-mono text-floodlight">{row.students}</td>
                      <td className="px-5 py-4 font-mono text-floodlight">{row.sessions.toLocaleString('en-IN')}</td>
                      <td className="px-5 py-4 font-mono text-floodlight/80">{row.avgMin} min</td>
                      <td className="px-5 py-4">
                        <Stars rating={row.rating} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button className="text-[11px] font-mono uppercase tracking-[0.18em] text-saffron hover:underline">Schedule →</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </CoachLayout>
  );
};

const Bar: React.FC<{ label: string; value: number; max: number; suffix?: string }> = ({ label, value, max, suffix }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-floodlight/85 mb-1.5">
        <span>{label}</span>
        <span className="text-saffron">{value}{suffix || ''}</span>
      </div>
      <div className="h-1.5 bg-base rounded-full border border-line overflow-hidden">
        <div className="h-full bg-saffron rounded-full" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

const Stars: React.FC<{ rating: number }> = ({ rating }) => {
  const full = Math.floor(rating);
  return (
    <div className="flex items-center gap-0.5 font-mono text-sm">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={i < full ? 'text-saffron' : 'text-line'}>★</span>
      ))}
      <span className="ml-1.5 text-[11px] text-muted">{rating.toFixed(1)}</span>
    </div>
  );
};

export default Coach3DModulesPage;
