import React, { useState } from 'react';
import Head from 'next/head';

type Notif = {
  id: string;
  kind: 'squad' | 'booking' | 'system' | 'mention' | 'payment';
  title: string;
  body: string;
  time: string;
  unread: boolean;
  cta?: string;
};

const ALL: Notif[] = [
  { id: 'N1', kind: 'squad',   title: 'Aarav invited you to 5-a-side at Shivaji Park',  body: 'Today · 8:30 PM · ₹180 split · 4 spots left',          time: '2 min',  unread: true,  cta: 'Accept' },
  { id: 'N2', kind: 'booking', title: 'Your booking at MIG Club is confirmed',          body: 'Badminton court · Tomorrow 7-8 PM · Court 2',          time: '14 min', unread: true,  cta: 'View' },
  { id: 'N3', kind: 'mention', title: 'Coach Ravi tagged you in a training plan',       body: 'Bowling drills for Sunday — review before practice',   time: '1 hr',   unread: true,  cta: 'Open' },
  { id: 'N4', kind: 'squad',   title: 'Mehek joined your Cricket squad call',           body: 'Marine Lines Maidan · Sat 7 AM',                       time: '2 hr',   unread: false, cta: 'View squad' },
  { id: 'N5', kind: 'payment', title: 'Wallet top-up of ₹500 received',                  body: 'UPI · GPay · Ref PI-2297',                              time: '3 hr',   unread: false },
  { id: 'N6', kind: 'system',  title: 'PlayPoints booking · Bandra Gymkhana cancelled', body: 'Refunded ₹350 to your wallet',                          time: '5 hr',   unread: false, cta: 'Find another' },
  { id: 'N7', kind: 'squad',   title: 'Imran posted: Need one more for football',       body: 'Cooperage · Today 9 PM · Defender preferred',          time: '7 hr',   unread: false, cta: 'Join' },
  { id: 'N8', kind: 'booking', title: 'Coach Ravi’s session starts in 30 min',          body: 'Marine Lines Maidan · Net practice',                   time: '8 hr',   unread: false, cta: 'Get directions' },
  { id: 'N9', kind: 'mention', title: 'Priya replied in your squad chat',                body: '“Bringing extra shuttles — see you at 7”',              time: '1 day',  unread: false },
  { id: 'N10', kind: 'system', title: 'KYC verified · trust badge unlocked',             body: 'Aadhaar + face match cleared',                          time: '2 days', unread: false },
  { id: 'N11', kind: 'payment',title: 'Refund processed · Tournament refund ₹350',      body: 'Settled to your wallet · Andheri 5-a-side',            time: '3 days', unread: false },
  { id: 'N12', kind: 'system', title: 'Coach Ravi added new availability slots',        body: 'Tue/Thu/Sat evenings 5-9 PM',                          time: '4 days', unread: false, cta: 'Book' },
];

const TABS = [
  { id: 'all',     label: 'All' },
  { id: 'mention', label: 'Mentions' },
  { id: 'squad',   label: 'Squad calls' },
  { id: 'system',  label: 'System' },
];

const ICONS: Record<Notif['kind'], string> = {
  squad:   'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  booking: 'M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM16 2v4M8 2v4M3 10h18',
  mention: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
  payment: 'M3 6h18M3 12h18M3 18h12',
  system:  'M12 1v6m0 6v6M4.22 4.22l4.24 4.24m7.08 7.08 4.24 4.24M1 12h6m6 0h6M4.22 19.78l4.24-4.24m7.08-7.08 4.24-4.24',
};

const PlayerNotifications: React.FC = () => {
  const [tab, setTab] = useState('all');
  const [items, setItems] = useState(ALL);

  const filtered = tab === 'all' ? items : items.filter((n) => n.kind === tab);
  const unreadCount = items.filter((n) => n.unread).length;
  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  return (
    <div className="bg-base text-floodlight min-h-screen">
      <Head>
        <title>Notifications — PlayIndia</title>
      </Head>

      <div className="max-w-4xl mx-auto px-5 lg:px-8 py-10">
        <div className="flex items-end justify-between gap-4 flex-wrap mb-8">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ inbox</div>
            <h1 className="display text-floodlight text-3xl lg:text-5xl">Notifications</h1>
            <p className="mt-2 text-muted">{unreadCount} unread · last refresh just now</p>
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="btn-ghost !py-2.5 !px-4 text-xs">Mark all read</button>
          )}
        </div>

        <div className="flex gap-1 mb-6 border-b border-line overflow-x-auto">
          {TABS.map((t) => {
            const count = t.id === 'all' ? items.length : items.filter((n) => n.kind === t.id).length;
            const unread = t.id === 'all' ? items.filter((n) => n.unread).length : items.filter((n) => n.kind === t.id && n.unread).length;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative px-4 py-3 font-display uppercase tracking-wider text-xs transition-colors whitespace-nowrap ${
                  tab === t.id ? 'text-saffron' : 'text-muted hover:text-floodlight'
                }`}
              >
                {t.label}
                <span className="ml-2 font-mono text-[10px] text-muted">{count}</span>
                {unread > 0 && <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-saffron text-base text-[9px] font-mono">{unread}</span>}
                {tab === t.id && <span className="absolute left-3 right-3 -bottom-px h-0.5 bg-saffron" />}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {filtered.map((n) => (
            <article key={n.id} className={`relative card p-4 lg:p-5 ${n.unread ? '' : 'opacity-80'}`}>
              {n.unread && <span className="absolute top-3 left-2 w-1.5 h-1.5 rounded-full bg-saffron" aria-label="Unread" />}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-base border border-line text-saffron">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d={ICONS[n.kind]} />
                    </svg>
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-floodlight text-sm uppercase tracking-wide leading-tight">{n.title}</h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted flex-shrink-0">{n.time}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-floodlight/75 leading-relaxed">{n.body}</p>
                  {n.cta && (
                    <div className="mt-3">
                      <button className="link-athletic text-saffron">{n.cta} →</button>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <div className="card p-12 text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ inbox zero</div>
              <p className="mt-3 text-floodlight text-lg">Nothing in this tab.</p>
              <p className="text-muted text-sm">When something happens, it shows up here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlayerNotifications;
