import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/Layout';

const NAV_LINKS = [
  { href: '/profile', label: 'Dashboard' },
  { href: '/player/fitness', label: 'Fitness' },
  { href: '/player/tournaments', label: 'Tournaments' },
  { href: '/player/bookings', label: 'Bookings' },
  { href: '/player/equipment', label: 'Equipment', active: true },
  { href: '/profile', label: 'Profile' },
  { href: '/logout', label: 'Logout' },
];

const PRODUCTS = [
  { name: 'Pro Cricket Bat', brand: 'SG Pro Series', rating: 4.2, price: '₹2,499' },
  { name: 'Wilson Tennis Racket', brand: 'Ultra Team 2.0', rating: 4.8, price: '₹3,299' },
  { name: 'Yonex Badminton Set', brand: 'Nanoray 800', rating: 4.0, price: '₹1,899' },
  { name: 'Adidas Football', brand: 'FIFA World Cup', rating: 4.5, price: '₹1,299' },
  { name: 'Nike Basketball', brand: 'Elite Series', rating: 4.3, price: '₹999' },
  { name: 'Puma Tracksuit', brand: "Men's Fitness", rating: 4.1, price: '₹2,199' },
  { name: 'Mongoose Helmet', brand: 'Cricket Safety', rating: 4.6, price: '₹1,499' },
  { name: 'Head Tennis Balls', brand: 'Premium Set', rating: 4.4, price: '₹899' },
];

const ORDERS = [
  { id: 'ORD-001234', name: 'Pro Cricket Bat', sub: 'SG Pro Series', date: 'May 15, 2024', amt: '₹2,499', status: 'Delivered', actions: ['Track', 'Review'] },
  { id: 'ORD-001233', name: 'Wilson Tennis Racket', sub: 'Ultra Team 2.0', date: 'May 10, 2024', amt: '₹3,299', status: 'Shipped', actions: ['Track', 'Cancel'] },
  { id: 'ORD-001232', name: 'Yonex Badminton Set', sub: 'Nanoray 800', date: 'May 5, 2024', amt: '₹1,899', status: 'Processing', actions: ['Track', 'Cancel'] },
  { id: 'ORD-001231', name: 'Adidas Football', sub: 'FIFA World Cup', date: 'Apr 28, 2024', amt: '₹1,299', status: 'Delivered', actions: ['Track', 'Review'] },
];

const CART = [
  { name: 'Pro Cricket Bat', sub: 'SG Pro Series', price: '₹2,499' },
  { name: 'Wilson Tennis Racket', sub: 'Ultra Team 2.0', price: '₹3,299' },
  { name: 'Yonex Badminton Set', sub: 'Nanoray 800', price: '₹1,899' },
];

const statusClass = (s: string) => {
  if (s === 'Delivered') return 'border-lime/40 text-lime bg-lime/10';
  if (s === 'Shipped' || s === 'Processing') return 'border-saffron/40 text-saffron bg-saffron/10';
  return 'border-line text-floodlight bg-surface-2/40';
};

const Stars: React.FC<{ rating: number }> = ({ rating }) => {
  const full = Math.round(rating);
  return (
    <span className="font-mono text-xs">
      <span className="text-lime">{'★'.repeat(full)}</span>
      <span className="text-muted">{'★'.repeat(5 - full)}</span>
      <span className="ml-1.5 text-muted">({rating.toFixed(1)})</span>
    </span>
  );
};

const PlayerEquipmentPage = () => {
  const [activeTab, setActiveTab] = useState('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const TABS = [
    { id: 'browse', label: 'Browse' },
    { id: 'my-orders', label: 'My orders' },
    { id: 'cart', label: 'Cart (3)' },
  ];

  return (
    <Layout title="Player Equipment - TeamUp India" description="Buy quality sports equipment as a player">
      <Head>
        <title>Player Equipment - TeamUp India</title>
        <meta name="description" content="Buy quality sports equipment as a player" />
      </Head>

      <div className="min-h-screen bg-base text-floodlight">
        <header className="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
          <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-3.5 flex items-center gap-6">
            <Link href="/profile" className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime">/ player</span>
              <span className="font-display text-floodlight text-lg leading-none">PlayIndia</span>
            </Link>
            <nav className="flex items-center gap-1 ml-4 flex-1 overflow-x-auto -mx-1 px-1">
              {NAV_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={`flex-shrink-0 px-3 py-2 text-xs font-mono uppercase tracking-[0.18em] rounded-full transition-colors ${
                  l.active ? 'text-base bg-lime' : 'text-floodlight/70 hover:text-floodlight hover:bg-surface-2/60'
                }`}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime mb-3">/ player · equipment</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Gear up.</h1>
            <p className="mt-3 text-floodlight/70 max-w-xl">
              Quality equipment from verified stores, shipped to your door.
            </p>
          </div>

          {/* Tabs */}
          <div className="mb-6 flex gap-2 overflow-x-auto -mx-1 px-1 border-b border-line pb-3">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex-shrink-0 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.18em] transition-colors border ${
                  activeTab === t.id
                    ? 'bg-lime text-base border-lime'
                    : 'bg-base text-floodlight/80 border-line hover:border-lime/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'browse' && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="card p-5">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <svg viewBox="0 0 24 24" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="M21 21l-4.3-4.3" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search equipment by name, brand, or sport…"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-base border border-line text-floodlight placeholder:text-muted text-sm focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-base border border-line text-floodlight text-xs font-mono uppercase tracking-[0.18em] focus:outline-none focus:border-lime transition-colors"
                  >
                    <option value="">All categories</option>
                    <option value="cricket">Cricket</option>
                    <option value="football">Football</option>
                    <option value="tennis">Tennis</option>
                    <option value="badminton">Badminton</option>
                    <option value="basketball">Basketball</option>
                    <option value="athletic">Athletic wear</option>
                    <option value="accessories">Accessories</option>
                  </select>
                  <select className="px-3 py-2 rounded-lg bg-base border border-line text-floodlight text-xs font-mono uppercase tracking-[0.18em] focus:outline-none focus:border-lime transition-colors">
                    <option>Price · Low to high</option>
                    <option>Price · High to low</option>
                    <option>Top rated</option>
                    <option>Newest first</option>
                  </select>
                </div>
              </div>

              {/* Products grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {PRODUCTS.map((p) => (
                  <div key={p.name} className="card overflow-hidden flex flex-col">
                    <div className="aspect-[4/3] bg-base border-b border-line pitch-grid flex items-center justify-center">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">No image</span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-display text-floodlight text-lg leading-tight">{p.name}</h3>
                      <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted mt-1">{p.brand}</p>
                      <div className="mt-2"><Stars rating={p.rating} /></div>
                      <div className="mt-5 flex items-center justify-between pt-4 border-t border-line">
                        <span className="font-display tnum text-lime text-xl">{p.price}</span>
                        <button className="btn-lime !py-1.5 !px-3 text-[10px]">Add</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'my-orders' && (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-line">
                      {['Order', 'Product', 'Date', 'Amount', 'Status', 'Actions'].map((h) => (
                        <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ORDERS.map((o) => (
                      <tr key={o.id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                        <td className="px-5 py-3.5 text-sm font-mono text-floodlight">#{o.id}</td>
                        <td className="px-5 py-3.5">
                          <div className="text-sm text-floodlight">{o.name}</div>
                          <div className="text-xs font-mono text-muted mt-0.5">{o.sub}</div>
                        </td>
                        <td className="px-5 py-3.5 text-xs font-mono text-muted whitespace-nowrap">{o.date}</td>
                        <td className="px-5 py-3.5 text-sm font-display tnum text-floodlight">{o.amt}</td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusClass(o.status)}`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {o.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          {o.actions.map((a, i) => (
                            <button key={a} className={`link-athletic ${i === 0 ? 'text-lime' : 'text-floodlight/70'} ${i > 0 ? 'ml-4' : ''}`}>
                              {a} →
                            </button>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'cart' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 card p-6 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ items · {CART.length}</div>
                <div className="space-y-1">
                  {CART.map((c, i) => (
                    <div key={i} className="flex items-center gap-4 py-4 border-b border-line last:border-0">
                      <div className="w-16 h-16 rounded-lg bg-base border border-line pitch-grid flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-floodlight">{c.name}</h4>
                        <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted mt-1">{c.sub}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <span className="font-display tnum text-lime">{c.price}</span>
                          <div className="flex items-center gap-2">
                            <button className="w-7 h-7 rounded-full border border-line text-floodlight text-sm hover:border-lime hover:text-lime transition-colors">−</button>
                            <span className="font-mono text-sm text-floodlight w-4 text-center">1</span>
                            <button className="w-7 h-7 rounded-full border border-line text-floodlight text-sm hover:border-lime hover:text-lime transition-colors">+</button>
                          </div>
                        </div>
                      </div>
                      <button className="link-athletic text-saffron text-xs">Remove →</button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 lg:p-8 h-fit">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ summary</div>
                <h3 className="mt-1 font-display text-floodlight text-2xl mb-5">Order summary</h3>
                <dl className="text-sm space-y-3">
                  <div className="flex justify-between"><dt className="text-floodlight/60">Subtotal</dt><dd className="font-display tnum text-floodlight">₹7,697</dd></div>
                  <div className="flex justify-between"><dt className="text-floodlight/60">Delivery</dt><dd className="font-display tnum text-floodlight">₹99</dd></div>
                  <div className="flex justify-between"><dt className="text-floodlight/60">Tax</dt><dd className="font-display tnum text-floodlight">₹587</dd></div>
                  <div className="flex justify-between pt-3 border-t border-line">
                    <dt className="text-floodlight font-medium">Total</dt>
                    <dd className="font-display tnum text-lime text-2xl">₹8,383</dd>
                  </div>
                </dl>
                <button className="btn-lime w-full justify-center mt-6">Checkout</button>
                <button className="btn-ghost w-full justify-center mt-3">Continue shopping</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PlayerEquipmentPage;
