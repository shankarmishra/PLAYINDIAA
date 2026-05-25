import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

type Txn = { id: string; type: 'in' | 'out'; desc: string; date: string; amount: number; status: 'success' | 'pending' | 'failed' };

const TXNS: Txn[] = [
  { id: 'PI-2298', type: 'out', desc: 'Pitch fee · Marine Lines Maidan',       date: 'Today · 8:36 PM',  amount: 180, status: 'success' },
  { id: 'PI-2297', type: 'in',  desc: 'Wallet top-up · UPI · GPay',             date: 'Today · 7:14 PM',  amount: 500, status: 'success' },
  { id: 'PI-2294', type: 'out', desc: 'Coaching · Ravi Iyer · 1 hr',            date: 'Yesterday',         amount: 800, status: 'success' },
  { id: 'PI-2290', type: 'in',  desc: 'Tournament refund · Andheri 5-a-side',   date: '22 May',            amount: 350, status: 'success' },
  { id: 'PI-2287', type: 'out', desc: 'Cricket balls (3) · Bandra Sports Hub',  date: '20 May',            amount: 450, status: 'success' },
  { id: 'PI-2284', type: 'in',  desc: 'Referral bonus · Mehek joined',          date: '18 May',            amount: 50,  status: 'success' },
  { id: 'PI-2280', type: 'out', desc: 'Pitch fee · Shivaji Park 6 AM',          date: '17 May',            amount: 120, status: 'success' },
  { id: 'PI-2278', type: 'in',  desc: 'Wallet top-up · UPI',                    date: '15 May',            amount: 1000,status: 'success' },
  { id: 'PI-2274', type: 'out', desc: 'Tournament entry · Marine Lines T20',    date: '14 May',            amount: 1200,status: 'success' },
  { id: 'PI-2271', type: 'out', desc: 'Kookaburra Kahuna bat · Andheri Cricket', date: '12 May',           amount: 4200,status: 'pending' },
];

const QUICK_ADD = [100, 500, 1000, 2000];

const PlayerWallet: React.FC = () => {
  const [balance] = useState(2840);
  const [adding, setAdding] = useState(false);
  const [amount, setAmount] = useState<number | ''>('');

  return (
    <div className="bg-base text-floodlight min-h-screen">
      <Head>
        <title>Wallet — PlayIndia</title>
      </Head>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ wallet</div>
        <h1 className="display text-floodlight text-3xl lg:text-5xl mb-8">Your money. Your moves.</h1>

        <div className="grid lg:grid-cols-12 gap-6 mb-10">
          {/* Balance card */}
          <div className="lg:col-span-7 card p-7 lg:p-10 relative overflow-hidden">
            <div className="floodlight absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="relative">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Available balance · Bandra branch</div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display tnum text-floodlight text-5xl lg:text-7xl">₹</span>
                <span className="font-display tnum text-floodlight text-5xl lg:text-7xl">{balance.toLocaleString('en-IN')}</span>
              </div>
              <div className="mt-1 text-xs font-mono text-muted">Last updated · just now · IST</div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={() => setAdding(true)} className="btn-lime !py-3 !px-5 text-xs">
                  Add money
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                </button>
                <button className="btn-ghost !py-3 !px-5 text-xs">Withdraw</button>
                <button className="btn-ghost !py-3 !px-5 text-xs">
                  Statement
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                </button>
              </div>

              {adding && (
                <div className="mt-6 p-4 rounded-xl border border-line bg-base">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">/ quick add (₹)</div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {QUICK_ADD.map((v) => (
                      <button key={v} onClick={() => setAmount(v)} className={`chip ${amount === v ? '!bg-floodlight !text-base !border-floodlight' : ''}`}>₹ {v.toLocaleString('en-IN')}</button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                      placeholder="Custom amount"
                      className="flex-1 rounded-lg bg-surface border border-line text-floodlight px-4 py-3 focus:outline-none focus:border-saffron"
                    />
                    <button className="btn-lime !py-3 !px-5 text-xs">Pay · UPI</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Payment methods + perks */}
          <div className="lg:col-span-5 space-y-5">
            <div className="card p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ payment methods</div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { label: 'UPI · GPay', primary: true },
                  { label: 'UPI · PhonePe', primary: false },
                  { label: 'HDFC Card', primary: false },
                  { label: 'Net Banking', primary: false },
                ].map((m) => (
                  <div key={m.label} className={`px-3 py-2 rounded-lg border text-xs font-mono ${m.primary ? 'border-saffron bg-saffron/10 text-floodlight' : 'border-line text-muted'}`}>
                    {m.label}{m.primary && <span className="ml-1 text-saffron">✓</span>}
                  </div>
                ))}
              </div>
              <Link href="/player/settings" className="mt-3 inline-flex link-athletic text-saffron">Manage methods →</Link>
            </div>

            <div className="card p-5 bg-floodlight text-base">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ perk</div>
              <h3 className="mt-2 font-display text-2xl">Earn ₹50 per invite</h3>
              <p className="mt-2 text-sm text-base/70">Friend joins via your link + plays first match — you both get ₹50 wallet credit.</p>
              <button className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron text-base text-xs font-display uppercase tracking-wider">
                Copy invite link
              </button>
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron">/ transactions</div>
              <h2 className="mt-1 font-display text-floodlight text-2xl">Last 30 days</h2>
            </div>
            <div className="flex items-center gap-2">
              <button className="chip">All</button>
              <button className="chip border-dashed text-muted">In only</button>
              <button className="chip border-dashed text-muted">Out only</button>
            </div>
          </div>
          <div className="card overflow-hidden">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-line bg-base">
                  {['', 'Description', 'Ref', 'When', 'Amount'].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TXNS.map((t) => (
                  <tr key={t.id} className="border-b border-line last:border-0 hover:bg-base transition-colors">
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${t.type === 'in' ? 'bg-pitch/10 text-pitch' : 'bg-saffron/10 text-saffron'}`}>
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                          {t.type === 'in' ? <path d="M5 12h14m-6-6-6 6 6 6" /> : <path d="M19 12H5m6 6 6-6-6-6" />}
                        </svg>
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-floodlight">{t.desc}</td>
                    <td className="px-5 py-3.5 text-xs font-mono text-muted">{t.id}</td>
                    <td className="px-5 py-3.5 text-xs font-mono text-muted">{t.date}</td>
                    <td className="px-5 py-3.5 text-right">
                      <span className={`font-display tnum text-lg ${t.type === 'in' ? 'text-pitch' : 'text-floodlight'}`}>
                        {t.type === 'in' ? '+' : '−'}₹{t.amount.toLocaleString('en-IN')}
                      </span>
                      {t.status === 'pending' && <div className="text-[10px] font-mono uppercase tracking-wider text-saffron">pending</div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerWallet;
