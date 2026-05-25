import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

const API_BASE_URL = BACKEND_API_URL;

const AdminCMSPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('banners');
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [banners, setBanners] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [promotions, setPromotions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [editingBanner, setEditingBanner] = useState<any>(null);
  const [bannerForm, setBannerForm] = useState({
    title: '',
    subtitle: '',
    image: '',
    link: '',
    linkType: 'none',
    linkId: '',
    status: 'active',
    priority: 0,
    startDate: '',
    endDate: '',
    targetAudience: ['all'],
    bannerType: 'general', // 'home', 'shop', 'tournament', 'general'
  });

  useEffect(() => {
    const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
    const adminData = typeof window !== 'undefined' ? localStorage.getItem('admin') : null;

    if (!adminToken || !adminData) {
      router.push('/admin/login');
      return;
    }

    try {
      setAdminInfo(JSON.parse(adminData));
    } catch (e) {
      console.error('Error parsing admin data:', e);
    }

    fetchBanners();
  }, [router]);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      
      const response = await fetch(`${API_BASE_URL}/api/banners/all`, {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setBanners(data.data || []);
        }
      }
    } catch (error) {
      console.error('Error fetching banners:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBanner = () => {
    setEditingBanner(null);
    setBannerForm({
      title: '',
      subtitle: '',
      image: '',
      link: '',
      linkType: 'none',
      linkId: '',
      status: 'active',
      priority: 0,
      startDate: '',
      endDate: '',
      targetAudience: ['all'],
      bannerType: 'general',
    });
    setShowBannerModal(true);
  };

  const handleEditBanner = (banner: any) => {
    setEditingBanner(banner);
    setBannerForm({
      title: banner.title || '',
      subtitle: banner.subtitle || '',
      image: banner.image || '',
      link: banner.link || '',
      linkType: banner.linkType || 'none',
      linkId: banner.linkId || '',
      status: banner.status || 'active',
      priority: banner.priority || 0,
      startDate: banner.startDate ? new Date(banner.startDate).toISOString().split('T')[0] : '',
      endDate: banner.endDate ? new Date(banner.endDate).toISOString().split('T')[0] : '',
      targetAudience: banner.targetAudience || ['all'],
      bannerType: banner.bannerType || 'general',
    });
    setShowBannerModal(true);
  };

  const handleSaveBanner = async () => {
    try {
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      
      const bannerData = {
        ...bannerForm,
        startDate: bannerForm.startDate ? new Date(bannerForm.startDate).toISOString() : undefined,
        endDate: bannerForm.endDate ? new Date(bannerForm.endDate).toISOString() : undefined,
      };

      const url = editingBanner
        ? `${API_BASE_URL}/api/banners/${editingBanner._id}`
        : `${API_BASE_URL}/api/banners`;

      const method = editingBanner ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bannerData),
      });

      if (response.ok) {
        await fetchBanners();
        setShowBannerModal(false);
        setEditingBanner(null);
        alert(editingBanner ? 'Banner updated successfully!' : 'Banner created successfully!');
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to save banner');
      }
    } catch (error) {
      console.error('Error saving banner:', error);
      alert('Failed to save banner. Please try again.');
    }
  };

  const handleDeleteBanner = async (bannerId: string) => {
    if (!confirm('Are you sure you want to delete this banner?')) return;

    try {
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      
      const response = await fetch(`${API_BASE_URL}/api/banners/${bannerId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        await fetchBanners();
        alert('Banner deleted successfully!');
      } else {
        const error = await response.json();
        alert(error.message || 'Failed to delete banner');
      }
    } catch (error) {
      console.error('Error deleting banner:', error);
      alert('Failed to delete banner. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>CMS — PlayIndia Admin</title>
        <meta name="description" content="Manage homepage banners, app announcements, and promotions" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ cms · operator view</div>
          <h1 className="display text-floodlight text-5xl lg:text-6xl">Content desk.</h1>
          <p className="mt-3 text-floodlight/70 text-base">Banners, announcements and promotions across every surface.</p>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-line mb-6">
          <nav className="flex gap-8">
            {[
              { key: 'banners', label: 'Homepage banners' },
              { key: 'announcements', label: 'App announcements' },
              { key: 'promotions', label: 'Promotions' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`py-4 px-1 border-b-2 font-display uppercase tracking-wider text-sm transition-colors ${
                  activeTab === tab.key
                    ? 'border-saffron text-saffron'
                    : 'border-transparent text-muted hover:text-floodlight hover:border-line'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'banners' && (
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ banners</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Homepage banners</h2>
                </div>
                <button
                  onClick={handleAddBanner}
                  className="btn-lime !py-2.5 !px-5 text-xs"
                >
                  + Add banner
                </button>
              </div>

              {loading ? (
                <div className="text-center py-16">
                  <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
                  <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading banners…</p>
                </div>
              ) : banners.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {banners.map((banner) => (
                    <div key={banner._id || banner.id} className="bg-base border border-line rounded-xl overflow-hidden hover:border-saffron/40 transition-colors">
                      <div className="relative w-full h-48 bg-surface-2">
                        {banner.image ? (
                          <img
                            src={banner.image}
                            alt={banner.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted font-mono text-xs uppercase tracking-[0.22em]">
                            No image
                          </div>
                        )}
                        <div className="absolute top-2 right-2">
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                            banner.status === 'active' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            banner.status === 'scheduled' ? 'border-saffron/40 text-saffron bg-saffron/10' :
                            'border-line text-muted bg-base/80'
                          }`}>
                            <span className="w-1 h-1 rounded-full bg-current" />
                            {banner.status}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-display text-floodlight text-lg mb-1 uppercase tracking-wide">{banner.title}</h3>
                        <p className="text-sm text-floodlight/70 mb-3">{banner.subtitle}</p>
                        <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted mb-4 space-y-0.5">
                          <p>Priority · <span className="text-saffron tnum">{banner.priority}</span></p>
                          <p>Clicks <span className="text-floodlight tnum">{banner.clicks || 0}</span> · Views <span className="text-floodlight tnum">{banner.views || 0}</span></p>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <button
                            onClick={() => handleEditBanner(banner)}
                            className="text-xs font-mono uppercase tracking-wider bg-surface-2 hover:bg-surface border border-line hover:border-saffron/40 text-floodlight py-1.5 px-3 rounded-lg transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteBanner(banner._id || banner.id)}
                            className="text-xs font-mono uppercase tracking-wider bg-saffron/10 hover:bg-saffron/20 border border-saffron/40 text-saffron py-1.5 px-3 rounded-lg transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 text-muted">
                  <div className="font-display text-saffron text-4xl mb-3">00</div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em]">No banners yet</p>
                  <p className="mt-2 text-floodlight/60 text-sm">Click "Add banner" to create one</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'announcements' && (
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ announcements</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">App announcements</h2>
                </div>
                <button className="btn-lime !py-2.5 !px-5 text-xs">+ Add announcement</button>
              </div>

              {announcements.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-line">
                        {['Title', 'Date', 'Status', 'Actions'].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {announcements.map((announcement) => (
                        <tr key={announcement.id} className="border-b border-line last:border-0 hover:bg-surface-2/40 transition-colors">
                          <td className="px-5 py-3.5 text-sm text-floodlight">{announcement.title}</td>
                          <td className="px-5 py-3.5 text-xs font-mono text-muted">{announcement.date}</td>
                          <td className="px-5 py-3.5">
                            <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${
                              announcement.status === 'active' ? 'border-saffron/40 text-saffron bg-saffron/10' : 'border-line text-muted'
                            }`}>
                              <span className="w-1 h-1 rounded-full bg-current" />
                              {announcement.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5">
                            <button className="text-xs font-mono uppercase tracking-wider bg-surface-2 hover:bg-surface border border-line hover:border-saffron/40 text-floodlight py-1.5 px-3 rounded-lg mr-2 transition-colors">Edit</button>
                            <button className="text-xs font-mono uppercase tracking-wider bg-saffron/10 hover:bg-saffron/20 border border-saffron/40 text-saffron py-1.5 px-3 rounded-lg transition-colors">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-16 text-muted">
                  <div className="font-display text-saffron text-4xl mb-3">00</div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em]">No announcements yet</p>
                  <p className="mt-2 text-floodlight/60 text-sm">Click "Add announcement" to create one</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'promotions' && (
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ promotions</div>
                  <h2 className="mt-1 font-display text-floodlight text-2xl">Promotions</h2>
                </div>
                <button className="btn-lime !py-2.5 !px-5 text-xs">+ Add promotion</button>
              </div>

              {promotions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {promotions.map((promo) => (
                    <div key={promo.id} className="bg-base border border-line rounded-xl p-5 hover:border-saffron/40 transition-colors">
                      <h3 className="font-display text-floodlight text-lg uppercase tracking-wide">{promo.title}</h3>
                      <p className="text-floodlight/70 text-sm mt-1">{promo.description}</p>
                      <div className="mt-4 space-y-1.5 font-mono text-xs">
                        <p className="text-muted uppercase tracking-wider"><span className="text-floodlight/80">Start:</span> <span className="text-floodlight">{promo.startDate}</span></p>
                        <p className="text-muted uppercase tracking-wider"><span className="text-floodlight/80">End:</span> <span className="text-floodlight">{promo.endDate}</span></p>
                        <p className="text-muted uppercase tracking-wider"><span className="text-floodlight/80">Status:</span>
                          <span className={`ml-2 ${promo.status === 'active' ? 'text-saffron' : 'text-muted'}`}>
                            {promo.status}
                          </span>
                        </p>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button className="text-xs font-mono uppercase tracking-wider bg-surface-2 hover:bg-surface border border-line hover:border-saffron/40 text-floodlight py-1.5 px-3 rounded-lg transition-colors">Edit</button>
                        <button className="text-xs font-mono uppercase tracking-wider bg-saffron/10 hover:bg-saffron/20 border border-saffron/40 text-saffron py-1.5 px-3 rounded-lg transition-colors">Deactivate</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 text-muted">
                  <div className="font-display text-saffron text-4xl mb-3">00</div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em]">No promotions yet</p>
                  <p className="mt-2 text-floodlight/60 text-sm">Click "Add promotion" to create one</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Banner Modal */}
      {showBannerModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-line text-floodlight rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-line">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron">/ banner · {editingBanner ? 'edit' : 'create'}</div>
                <h2 className="display text-floodlight text-2xl mt-1">{editingBanner ? 'Edit Banner' : 'New Banner'}</h2>
              </div>
              <button
                onClick={() => {
                  setShowBannerModal(false);
                  setEditingBanner(null);
                }}
                className="text-muted hover:text-saffron transition-colors w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Title *</label>
                <input
                  type="text"
                  value={bannerForm.title}
                  onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                  className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  placeholder="Banner title"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Subtitle</label>
                <input
                  type="text"
                  value={bannerForm.subtitle}
                  onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                  className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  placeholder="Banner subtitle"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Image URL *</label>
                <input
                  type="url"
                  value={bannerForm.image}
                  onChange={(e) => setBannerForm({ ...bannerForm, image: e.target.value })}
                  className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  placeholder="https://example.com/image.jpg"
                />
                {bannerForm.image && (
                  <img
                    src={bannerForm.image}
                    alt="Preview"
                    className="mt-3 w-full h-32 object-cover rounded-lg border border-line"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Link Type</label>
                <select
                  value={bannerForm.linkType}
                  onChange={(e) => setBannerForm({ ...bannerForm, linkType: e.target.value })}
                  className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                >
                  <option value="none">None</option>
                  <option value="tournament">Tournament</option>
                  <option value="product">Product</option>
                  <option value="coach">Coach</option>
                  <option value="external">External URL</option>
                </select>
              </div>

              {bannerForm.linkType !== 'none' && (
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">
                    {bannerForm.linkType === 'external' ? 'External URL' : `${bannerForm.linkType} ID`}
                  </label>
                  <input
                    type="text"
                    value={bannerForm.linkType === 'external' ? bannerForm.link : bannerForm.linkId}
                    onChange={(e) => {
                      if (bannerForm.linkType === 'external') {
                        setBannerForm({ ...bannerForm, link: e.target.value });
                      } else {
                        setBannerForm({ ...bannerForm, linkId: e.target.value });
                      }
                    }}
                    className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                    placeholder={bannerForm.linkType === 'external' ? 'https://example.com' : 'Enter ID'}
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Banner Type</label>
                <select
                  value={bannerForm.bannerType}
                  onChange={(e) => setBannerForm({ ...bannerForm, bannerType: e.target.value })}
                  className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                >
                  <option value="general">General</option>
                  <option value="home">Home Page</option>
                  <option value="shop">Shop Page</option>
                  <option value="tournament">Tournament</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Status</label>
                  <select
                    value={bannerForm.status}
                    onChange={(e) => setBannerForm({ ...bannerForm, status: e.target.value })}
                    className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Priority (0-100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={bannerForm.priority}
                    onChange={(e) => setBannerForm({ ...bannerForm, priority: parseInt(e.target.value) || 0 })}
                    className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Start Date (Optional)</label>
                  <input
                    type="date"
                    value={bannerForm.startDate}
                    onChange={(e) => setBannerForm({ ...bannerForm, startDate: e.target.value })}
                    className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">End Date (Optional)</label>
                  <input
                    type="date"
                    value={bannerForm.endDate}
                    onChange={(e) => setBannerForm({ ...bannerForm, endDate: e.target.value })}
                    className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-line flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowBannerModal(false);
                  setEditingBanner(null);
                }}
                className="btn-ghost !py-2 !px-5 text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveBanner}
                className="btn-lime !py-2 !px-5 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!bannerForm.title || !bannerForm.image}
              >
                {editingBanner ? 'Update Banner' : 'Create Banner'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCMSPage;
