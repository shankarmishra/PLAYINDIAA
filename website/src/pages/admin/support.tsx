import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import AdminNav from '../../components/AdminNav';
import { BACKEND_API_URL } from '../../config/constants';

interface Ticket {
  _id: string;
  userId: any;
  subject: string;
  category: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
  messages?: any[];
}

const AdminSupport = () => {
  const router = useRouter();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminInfo, setAdminInfo] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [message, setMessage] = useState('');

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

    fetchTickets();
  }, [router]);

  useEffect(() => {
    filterTickets();
  }, [tickets, statusFilter, priorityFilter]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/support/admin/tickets`, {
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });

      const data = await response.json();
      setTickets(data.data || data.tickets || []);
      setError(null);
    } catch (err: any) {
      console.error('Error fetching tickets:', err);
      setError(err.message || 'Failed to load support tickets');
    } finally {
      setLoading(false);
    }
  };

  const filterTickets = () => {
    let filtered = [...tickets];

    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(t => t.priority === priorityFilter);
    }

    setFilteredTickets(filtered);
  };

  const updateTicketStatus = async (ticketId: string, status: string) => {
    try {
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/support/admin/tickets/${ticketId}/status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update ticket status');
      }

      await fetchTickets();
      if (selectedTicket?._id === ticketId) {
        setSelectedTicket({ ...selectedTicket, status });
      }
      alert(`Ticket status updated to ${status} successfully!`);
    } catch (err: any) {
      console.error('Error updating ticket status:', err);
      alert(err.message || 'Failed to update ticket status');
    }
  };

  const sendMessage = async (ticketId: string) => {
    if (!message.trim()) {
      alert('Please enter a message');
      return;
    }

    try {
      const backendUrl = BACKEND_API_URL;
      const adminToken = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

      if (!adminToken) {
        throw new Error('Admin not authenticated');
      }

      const response = await fetch(`${backendUrl}/api/support/admin/tickets/${ticketId}/message`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to send message');
      }

      setMessage('');
      await fetchTickets();
      if (selectedTicket?._id === ticketId) {
        const updatedTicket = await fetch(`${backendUrl}/api/support/admin/tickets/${ticketId}`, {
          headers: { 'Authorization': `Bearer ${adminToken}` }
        }).then(r => r.json());
        setSelectedTicket(updatedTicket.data || updatedTicket);
      }
    } catch (err: any) {
      console.error('Error sending message:', err);
      alert(err.message || 'Failed to send message');
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      open: 'bg-blue-100 text-blue-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      resolved: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const colors: any = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      urgent: 'bg-red-100 text-red-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
    closed: tickets.filter(t => t.status === 'closed').length,
  };

  const statusPill = (status: string) => {
    const map: any = {
      open: 'border-saffron/40 text-saffron bg-saffron/10',
      in_progress: 'border-saffron/40 text-saffron bg-saffron/10',
      resolved: 'border-saffron/40 text-saffron bg-saffron/10',
      closed: 'border-line text-muted bg-base',
    };
    return map[status] || 'border-line text-muted';
  };

  const priorityPill = (priority: string) => {
    const map: any = {
      low: 'border-saffron/40 text-saffron bg-saffron/10',
      medium: 'border-saffron/40 text-saffron bg-saffron/10',
      high: 'border-saffron/40 text-saffron bg-saffron/10',
      urgent: 'border-saffron/40 text-saffron bg-saffron/10',
    };
    return map[priority] || 'border-line text-muted';
  };

  return (
    <div className="min-h-screen bg-base text-floodlight">
      <Head>
        <title>Support — PlayIndia Admin</title>
        <meta name="description" content="Manage support tickets" />
      </Head>

      <AdminNav adminInfo={adminInfo} />

      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-3">/ support · operator view</div>
            <h1 className="display text-floodlight text-5xl lg:text-6xl">Help desk.</h1>
            <p className="mt-3 text-floodlight/70 text-base">Triage and resolve every player, coach and store ticket.</p>
          </div>
          <button
            onClick={fetchTickets}
            disabled={loading}
            className="btn-ghost !py-2.5 !px-4 text-xs disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />
            </svg>
            Refresh
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-8 flex gap-3 rounded-lg border border-saffron/40 bg-saffron/10 px-5 py-4 text-sm text-floodlight">
            <svg viewBox="0 0 20 20" className="w-5 h-5 mt-0.5 flex-shrink-0 text-saffron" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM10 6v5M10 14v.01" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="font-display uppercase text-xs tracking-wider text-saffron mb-1">Network error</p>
              <p>{error}</p>
            </div>
            <button onClick={fetchTickets} className="link-athletic text-saffron flex-shrink-0">Retry →</button>
          </div>
        )}

        {/* Scoreboard */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line rounded-2xl overflow-hidden mb-10">
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S01 · total</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-floodlight">{stats.total}</div>
            <div className="mt-3 text-floodlight/75 text-sm">All tickets</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S02 · open</div>
            <div className={`mt-4 font-display tnum text-3xl lg:text-4xl leading-none ${stats.open > 0 ? 'text-saffron' : 'text-floodlight'}`}>{stats.open}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Open</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S03 · in progress</div>
            <div className={`mt-4 font-display tnum text-3xl lg:text-4xl leading-none ${stats.in_progress > 0 ? 'text-saffron' : 'text-floodlight'}`}>{stats.in_progress}</div>
            <div className="mt-3 text-floodlight/75 text-sm">In progress</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S04 · resolved</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-floodlight">{stats.resolved}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Resolved</div>
          </div>
          <div className="relative bg-base p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">S05 · closed</div>
            <div className="mt-4 font-display tnum text-3xl lg:text-4xl leading-none text-muted">{stats.closed}</div>
            <div className="mt-3 text-floodlight/75 text-sm">Closed</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted mb-4">/ filters</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
              >
                <option value="all">All status</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Priority</label>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
              >
                <option value="all">All priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={fetchTickets}
                className="btn-lime w-full justify-center"
              >
                Refresh
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tickets List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="border border-line rounded-2xl py-20 text-center">
                <div className="inline-block w-10 h-10 rounded-full border-2 border-line border-t-saffron animate-spin" />
                <p className="mt-4 text-muted font-mono text-xs uppercase tracking-[0.22em]">Loading tickets…</p>
              </div>
            ) : (
              <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-line">
                        {['Ticket ID', 'User', 'Subject', 'Priority', 'Status', 'Date'].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-[10px] font-mono uppercase tracking-[0.22em] text-muted">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTickets.length > 0 ? (
                        filteredTickets.map((ticket) => (
                          <tr
                            key={ticket._id}
                            onClick={() => setSelectedTicket(ticket)}
                            className={`cursor-pointer border-b border-line last:border-0 transition-colors ${
                              selectedTicket?._id === ticket._id ? 'bg-saffron/10' : 'hover:bg-surface-2/40'
                            }`}
                          >
                            <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-saffron">
                              {ticket._id.substring(0, 8)}…
                            </td>
                            <td className="px-5 py-3.5 whitespace-nowrap">
                              <div className="text-sm font-semibold text-floodlight">{ticket.userId?.name || 'N/A'}</div>
                              <div className="text-xs font-mono text-muted">{ticket.userId?.email || ''}</div>
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="text-sm text-floodlight">{ticket.subject}</div>
                              <div className="text-xs font-mono text-muted">{ticket.category}</div>
                            </td>
                            <td className="px-5 py-3.5 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${priorityPill(ticket.priority)}`}>
                                <span className="w-1 h-1 rounded-full bg-current" />
                                {ticket.priority}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusPill(ticket.status)}`}>
                                <span className="w-1 h-1 rounded-full bg-current" />
                                {ticket.status.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 whitespace-nowrap text-xs font-mono text-muted">
                              {formatDate(ticket.createdAt)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-5 py-12 text-center">
                            <div className="text-muted font-mono text-xs uppercase tracking-[0.22em]">No tickets found</div>
                            <div className="mt-2 text-floodlight/60 text-sm">Inbox is clear</div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Ticket Details */}
          <div className="lg:col-span-1">
            {selectedTicket ? (
              <div className="card p-6">
                <div className="mb-5 pb-4 border-b border-line">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-saffron mb-2">/ ticket · {selectedTicket._id.substring(0, 8)}</div>
                  <h3 className="font-display text-floodlight text-xl mb-3 uppercase tracking-wide">{selectedTicket.subject}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${statusPill(selectedTicket.status)}`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {selectedTicket.status.replace('_', ' ')}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2 py-1 rounded-full border ${priorityPill(selectedTicket.priority)}`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {selectedTicket.priority}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">User</span> <span className="text-floodlight ml-2">{selectedTicket.userId?.name || 'N/A'}</span></p>
                    <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Category</span> <span className="text-floodlight ml-2">{selectedTicket.category}</span></p>
                    <p><span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Created</span> <span className="text-floodlight ml-2 font-mono text-xs">{formatDate(selectedTicket.createdAt)}</span></p>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Update Status</label>
                  <select
                    value={selectedTicket.status}
                    onChange={(e) => updateTicketStatus(selectedTicket._id, e.target.value)}
                    className="w-full bg-base border border-line text-floodlight px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30"
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="block text-[11px] font-mono uppercase tracking-[0.22em] text-muted mb-2">Reply</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full bg-base border border-line text-floodlight placeholder:text-muted px-4 py-3 rounded-lg focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/30 resize-none"
                    placeholder="Type your reply…"
                  />
                  <button
                    onClick={() => sendMessage(selectedTicket._id)}
                    className="mt-3 btn-lime w-full justify-center"
                  >
                    Send Reply
                  </button>
                </div>
              </div>
            ) : (
              <div className="card p-8 text-center">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">/ inspector</div>
                <p className="mt-3 text-floodlight/60 text-sm">Select a ticket to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSupport;

