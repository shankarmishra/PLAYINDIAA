import React, { useState } from 'react';
import Head from 'next/head';

type Conv = {
  id: string;
  name: string;
  avatar: string;
  last: string;
  time: string;
  unread: number;
  online: boolean;
  group?: boolean;
};

const CONVS: Conv[] = [
  { id: 'C1', name: 'Marine Lines T20 · Squad', avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=MarineSquad&backgroundColor=ffffff', last: 'Aarav: Match locked. 7:30 PM tomorrow.', time: 'now',    unread: 3, online: true, group: true },
  { id: 'C2', name: 'Ravi Iyer · Coach',         avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=Ravi&backgroundColor=ffffff',         last: 'Sat morning at MIG works for you?',  time: '2m',     unread: 1, online: true },
  { id: 'C3', name: 'Priya Sharma',              avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=Priya&backgroundColor=ffffff',        last: 'Bringing extra shuttles — see you 7', time: '14m',    unread: 0, online: true },
  { id: 'C4', name: 'Bandra Cricket Group',      avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=Bandra&backgroundColor=ffffff',       last: 'Imran: Stumps after sunset OK?',     time: '1h',     unread: 2, online: false, group: true },
  { id: 'C5', name: 'Mehek Iyer',                avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=Mehek&backgroundColor=ffffff',        last: '👍',                                  time: '3h',     unread: 0, online: false },
  { id: 'C6', name: 'Sunday 6 AM Maidan',        avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=Sunday&backgroundColor=ffffff',       last: 'Aman: I’ll bring the ball',           time: 'yest',   unread: 0, online: false, group: true },
  { id: 'C7', name: 'Imran Khan',                avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=Imran&backgroundColor=ffffff',         last: 'Bro, defender chahiye Saturday',     time: 'yest',   unread: 0, online: false },
  { id: 'C8', name: 'PlayIndia Support',         avatar: 'https://api.dicebear.com/9.x/personas/svg?seed=Support&backgroundColor=ffffff',       last: 'Your refund has been processed.',     time: '2 days', unread: 0, online: false },
];

type Msg = { id: string; from: string; text: string; time: string; mine: boolean };

const THREAD: Record<string, Msg[]> = {
  C1: [
    { id: 'm1', from: 'Aarav',  text: 'Squad lock kar lo. Marine Lines confirmed for 7:30 PM tomorrow.', time: '7:14 PM', mine: false },
    { id: 'm2', from: 'Mehek',  text: '✅ count me in',                                                    time: '7:15 PM', mine: false },
    { id: 'm3', from: 'You',    text: 'Pads laga ke aana, last time I had to borrow',                     time: '7:17 PM', mine: true },
    { id: 'm4', from: 'Imran',  text: 'Ground charge ₹180 each. UPI on the squad wallet.',                time: '7:18 PM', mine: false },
    { id: 'm5', from: 'Aarav',  text: 'Match locked. 7:30 PM tomorrow. See you all there 🏏',             time: '7:30 PM', mine: false },
  ],
  C2: [
    { id: 'm1', from: 'Ravi',  text: 'Aaj practice kaisi rahi?',                  time: '6:02 PM', mine: false },
    { id: 'm2', from: 'You',   text: 'Bowling line was better. Length still inconsistent.', time: '6:14 PM', mine: true },
    { id: 'm3', from: 'Ravi',  text: 'Saturday morning let’s do a focused session. MIG?', time: '6:30 PM', mine: false },
    { id: 'm4', from: 'Ravi',  text: 'Sat morning at MIG works for you?',         time: '6:31 PM', mine: false },
  ],
};

const PlayerChat: React.FC = () => {
  const [active, setActive] = useState<string>('C1');
  const [draft, setDraft] = useState('');
  const conv = CONVS.find((c) => c.id === active)!;
  const thread = THREAD[active] || [];

  return (
    <div className="bg-base text-floodlight min-h-screen">
      <Head>
        <title>Chat — PlayIndia</title>
      </Head>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-6 lg:py-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ chat</div>
        <h1 className="display text-floodlight text-3xl lg:text-4xl mb-6">Squad messages</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-260px)] min-h-[520px]">
          {/* Conversations list */}
          <aside className="lg:col-span-4 card overflow-hidden flex flex-col">
            <div className="p-4 border-b border-line">
              <input
                type="search"
                placeholder="Search chats…"
                className="w-full rounded-lg bg-base border border-line text-floodlight placeholder:text-muted px-3 py-2.5 text-sm focus:outline-none focus:border-saffron"
              />
            </div>
            <ul className="flex-1 overflow-y-auto divide-y divide-line">
              {CONVS.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => setActive(c.id)}
                    className={`w-full text-left px-4 py-3.5 flex gap-3 items-start hover:bg-base transition-colors ${active === c.id ? 'bg-base' : ''}`}
                  >
                    <div className="relative flex-shrink-0">
                      <img src={c.avatar} alt="" className="w-10 h-10 rounded-full border border-line bg-white" />
                      {c.online && <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-pitch border-2 border-surface" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm text-floodlight truncate font-medium">{c.name}</span>
                        <span className="text-[10px] font-mono text-muted whitespace-nowrap">{c.time}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        {c.group && (
                          <span className="text-[9px] font-mono uppercase tracking-wider text-saffron border border-saffron/40 px-1.5 rounded">group</span>
                        )}
                        <p className="text-xs text-muted truncate flex-1">{c.last}</p>
                      </div>
                    </div>
                    {c.unread > 0 && (
                      <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-saffron text-base text-[10px] font-mono">{c.unread}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Thread */}
          <section className="lg:col-span-8 card overflow-hidden flex flex-col">
            <header className="px-5 py-3.5 border-b border-line flex items-center gap-3">
              <img src={conv.avatar} alt="" className="w-10 h-10 rounded-full border border-line bg-white" />
              <div className="flex-1 min-w-0">
                <div className="font-display text-floodlight text-base uppercase tracking-wide truncate">{conv.name}</div>
                <div className="text-xs font-mono text-muted">{conv.online ? <span className="text-pitch">● online</span> : 'last seen 2h ago'}</div>
              </div>
              <button className="text-muted hover:text-floodlight" aria-label="Call">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" /></svg>
              </button>
              <button className="text-muted hover:text-floodlight" aria-label="More">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3 bg-base">
              <div className="text-center">
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-muted px-2 py-1 rounded-full bg-surface border border-line">
                  Today
                </span>
              </div>
              {thread.map((m) => (
                <div key={m.id} className={`flex ${m.mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.mine ? 'bg-floodlight text-base rounded-br-sm' : 'bg-surface border border-line text-floodlight rounded-bl-sm'
                  }`}>
                    {!m.mine && conv.group && (
                      <div className="text-[10px] font-mono uppercase tracking-wider text-saffron mb-0.5">{m.from}</div>
                    )}
                    <div>{m.text}</div>
                    <div className={`text-[10px] font-mono mt-1 ${m.mine ? 'text-base/50' : 'text-muted'}`}>{m.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <footer className="px-4 py-3 border-t border-line">
              <div className="flex items-center gap-2">
                <button className="text-muted hover:text-saffron" aria-label="Attach">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
                </button>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Message…"
                  className="flex-1 rounded-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-2.5 focus:outline-none focus:border-saffron"
                />
                <button
                  onClick={() => setDraft('')}
                  disabled={!draft.trim()}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-floodlight text-saffron hover:bg-saffron hover:text-floodlight transition-colors disabled:opacity-40"
                  aria-label="Send"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m22 2-7 20-4-9-9-4 20-7Z" /></svg>
                </button>
              </div>
            </footer>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PlayerChat;
