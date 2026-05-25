import React, { useState } from 'react';
import Head from 'next/head';

const TABS = [
  { id: 'account',  label: 'Account' },
  { id: 'privacy',  label: 'Privacy' },
  { id: 'notify',   label: 'Notifications' },
  { id: 'apps',     label: 'Connected apps' },
  { id: 'danger',   label: 'Danger zone' },
];

const SPORTS = ['Cricket', 'Football', 'Badminton', 'Tennis', 'Pickleball', 'Kabaddi', 'Basketball', 'Hockey', 'TT'];

const Toggle: React.FC<{ on: boolean; onChange: () => void; label: string; desc?: string }> = ({ on, onChange, label, desc }) => (
  <div className="flex items-start justify-between gap-4 py-3.5 border-b border-line last:border-0">
    <div className="min-w-0">
      <div className="text-sm text-floodlight">{label}</div>
      {desc && <div className="text-xs text-muted mt-0.5">{desc}</div>}
    </div>
    <button
      type="button"
      onClick={onChange}
      className={`relative flex-shrink-0 inline-flex h-6 w-11 items-center rounded-full transition-colors ${on ? 'bg-saffron' : 'bg-line'}`}
      aria-pressed={on}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </button>
  </div>
);

const PlayerSettings: React.FC = () => {
  const [tab, setTab] = useState('account');
  const [form, setForm] = useState({
    name: 'Aarav Mehta',
    email: 'aarav@playindia.com',
    mobile: '+91 98765 43210',
    city: 'Bandra W, Mumbai',
    bio: 'Right-arm seamer. Tuesdays + Sundays.',
    sports: ['Cricket', 'Football', 'Badminton'],
  });
  const [privacy, setPrivacy] = useState({ profilePublic: true, showDistance: true, allowInvites: true, showInLeaderboard: true });
  const [notify, setNotify] = useState({
    pushSquad: true, pushBookings: true, pushPayments: true, pushMarketing: false,
    emailSquad: false, emailBookings: true, emailReceipts: true, emailMarketing: false,
    smsAuth: true, smsBookings: false,
  });
  const [apps, setApps] = useState({ calendar: false, healthConnect: true, gpay: true, phonepe: false });
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggleSport = (s: string) => {
    setForm((prev) => ({ ...prev, sports: prev.sports.includes(s) ? prev.sports.filter((x) => x !== s) : [...prev.sports, s] }));
  };

  return (
    <div className="bg-base text-floodlight min-h-screen">
      <Head>
        <title>Settings — PlayIndia</title>
      </Head>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ settings</div>
        <h1 className="display text-floodlight text-3xl lg:text-5xl mb-8">Your preferences</h1>

        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="col-span-12 lg:col-span-3">
            <nav className="card p-2 flex lg:flex-col gap-1 overflow-x-auto">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`text-left px-4 py-2.5 rounded-lg text-sm transition-colors whitespace-nowrap ${
                    tab === t.id
                      ? 'bg-floodlight text-saffron font-medium'
                      : 'text-floodlight hover:bg-base'
                  } ${t.id === 'danger' && tab !== t.id ? '!text-saffron' : ''}`}
                >
                  {t.label}
                </button>
              ))}
            </nav>

            {saved && (
              <div className="mt-4 px-4 py-2.5 rounded-lg bg-pitch/10 border border-pitch/40 text-pitch text-sm font-mono">
                ✓ Saved · just now
              </div>
            )}
          </aside>

          {/* Panel */}
          <section className="col-span-12 lg:col-span-9">
            {tab === 'account' && (
              <form onSubmit={handleSave} className="card p-7 space-y-5">
                <header>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ account</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Profile information</h2>
                </header>

                <div className="grid sm:grid-cols-2 gap-5">
                  {([
                    { id: 'name', label: 'Name',   type: 'text' },
                    { id: 'email', label: 'Email', type: 'email' },
                    { id: 'mobile', label: 'Mobile', type: 'tel' },
                    { id: 'city', label: 'City',   type: 'text' },
                  ] as const).map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block mb-2 text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{f.label}</label>
                      <input
                        id={f.id}
                        type={f.type}
                        value={(form as any)[f.id]}
                        onChange={(e) => setForm({ ...form, [f.id]: e.target.value })}
                        className="w-full rounded-lg bg-base border border-line text-floodlight px-4 py-3 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block mb-2 text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Bio</label>
                  <textarea
                    rows={3}
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    className="w-full rounded-lg bg-base border border-line text-floodlight px-4 py-3 focus:outline-none focus:border-saffron resize-none"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-[10px] font-mono uppercase tracking-[0.22em] text-muted">Preferred sports</label>
                  <div className="flex flex-wrap gap-2">
                    {SPORTS.map((s) => {
                      const on = form.sports.includes(s);
                      return (
                        <button
                          type="button"
                          key={s}
                          onClick={() => toggleSport(s)}
                          className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                            on ? 'bg-floodlight text-saffron border-floodlight' : 'bg-base text-floodlight border-line hover:border-saffron'
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-line">
                  <button type="submit" className="btn-lime !py-3 !px-5 text-xs">Save changes</button>
                </div>
              </form>
            )}

            {tab === 'privacy' && (
              <div className="card p-7">
                <header className="mb-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ privacy</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Who can see you</h2>
                </header>
                <Toggle on={privacy.profilePublic} onChange={() => setPrivacy({ ...privacy, profilePublic: !privacy.profilePublic })} label="Profile is public" desc="Anyone on PlayIndia can view your profile and stats" />
                <Toggle on={privacy.showDistance} onChange={() => setPrivacy({ ...privacy, showDistance: !privacy.showDistance })} label="Show distance to my location" desc="Other players see how far you are (rounded to 0.1 km)" />
                <Toggle on={privacy.allowInvites} onChange={() => setPrivacy({ ...privacy, allowInvites: !privacy.allowInvites })} label="Strangers can invite me to play" desc="Turn off if you only want to play with friends" />
                <Toggle on={privacy.showInLeaderboard} onChange={() => setPrivacy({ ...privacy, showInLeaderboard: !privacy.showInLeaderboard })} label="Appear on city leaderboards" desc="Your name and rank show in public Bandra rankings" />
              </div>
            )}

            {tab === 'notify' && (
              <div className="card p-7 space-y-6">
                <header>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ notifications</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">What you get pinged for</h2>
                </header>
                <div>
                  <h3 className="font-display text-floodlight text-xs uppercase tracking-wider mb-1">Push (mobile app)</h3>
                  <Toggle on={notify.pushSquad} onChange={() => setNotify({ ...notify, pushSquad: !notify.pushSquad })} label="Squad calls + invites" />
                  <Toggle on={notify.pushBookings} onChange={() => setNotify({ ...notify, pushBookings: !notify.pushBookings })} label="Booking reminders" />
                  <Toggle on={notify.pushPayments} onChange={() => setNotify({ ...notify, pushPayments: !notify.pushPayments })} label="Payment updates" />
                  <Toggle on={notify.pushMarketing} onChange={() => setNotify({ ...notify, pushMarketing: !notify.pushMarketing })} label="Tips + product news" desc="Weekly digest" />
                </div>
                <div>
                  <h3 className="font-display text-floodlight text-xs uppercase tracking-wider mb-1">Email</h3>
                  <Toggle on={notify.emailSquad} onChange={() => setNotify({ ...notify, emailSquad: !notify.emailSquad })} label="Squad calls + invites" />
                  <Toggle on={notify.emailBookings} onChange={() => setNotify({ ...notify, emailBookings: !notify.emailBookings })} label="Booking confirmations" />
                  <Toggle on={notify.emailReceipts} onChange={() => setNotify({ ...notify, emailReceipts: !notify.emailReceipts })} label="Receipts" />
                  <Toggle on={notify.emailMarketing} onChange={() => setNotify({ ...notify, emailMarketing: !notify.emailMarketing })} label="Weekly newsletter" />
                </div>
                <div>
                  <h3 className="font-display text-floodlight text-xs uppercase tracking-wider mb-1">SMS</h3>
                  <Toggle on={notify.smsAuth} onChange={() => setNotify({ ...notify, smsAuth: !notify.smsAuth })} label="Login + KYC OTPs" desc="We strongly recommend leaving this on" />
                  <Toggle on={notify.smsBookings} onChange={() => setNotify({ ...notify, smsBookings: !notify.smsBookings })} label="Booking SMS reminders" />
                </div>
              </div>
            )}

            {tab === 'apps' && (
              <div className="card p-7">
                <header className="mb-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">/ connected apps</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">External integrations</h2>
                </header>
                <Toggle on={apps.calendar} onChange={() => setApps({ ...apps, calendar: !apps.calendar })} label="Google Calendar" desc="Auto-add your bookings to your calendar" />
                <Toggle on={apps.healthConnect} onChange={() => setApps({ ...apps, healthConnect: !apps.healthConnect })} label="Health Connect" desc="Pull steps, heart rate, distance into your fitness panel" />
                <Toggle on={apps.gpay} onChange={() => setApps({ ...apps, gpay: !apps.gpay })} label="UPI · GPay" desc="Primary payment method" />
                <Toggle on={apps.phonepe} onChange={() => setApps({ ...apps, phonepe: !apps.phonepe })} label="UPI · PhonePe" desc="Backup payment method" />
              </div>
            )}

            {tab === 'danger' && (
              <div className="card p-7 border-saffron/40">
                <header className="mb-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-saffron">/ danger zone</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Heavy actions</h2>
                </header>
                <div className="divide-y divide-line">
                  {[
                    { t: 'Pause account', d: 'Hide your profile and stop notifications for 30 days. Bookings stay. Reactivate any time.', cta: 'Pause' },
                    { t: 'Export my data',     d: 'Download everything we have on you as JSON. Sent to your registered email.',              cta: 'Request export' },
                    { t: 'Delete account',     d: 'Permanently remove your profile, bookings, wallet history. Cannot be undone.',            cta: 'Delete', danger: true },
                  ].map((row) => (
                    <div key={row.t} className="py-4 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className={`text-sm ${row.danger ? 'text-saffron font-medium' : 'text-floodlight'}`}>{row.t}</div>
                        <div className="text-xs text-muted mt-1 max-w-xl">{row.d}</div>
                      </div>
                      <button className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-display uppercase tracking-wider border transition-colors ${
                        row.danger ? 'border-saffron text-saffron hover:bg-saffron hover:text-white' : 'border-line text-floodlight hover:border-floodlight'
                      }`}>
                        {row.cta}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default PlayerSettings;
