import React, { useEffect, useState } from 'react';
import { Receipt, Plus, Trash2, CheckCircle, Search, Download } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';

const InvoicesPage = () => {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [message, setMessage] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newInvoice, setNewInvoice] = useState({ plan: 'Starter', status: 'Pending', description: '' });
  const [creating, setCreating] = useState(false);

  const isAdminOrManager = user?.role === 'admin' || user?.role === 'manager';

  const fetchInvoices = async () => {
    try {
      const { data } = await api.get('/invoices');
      setInvoices(data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to load invoices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await api.post('/invoices', newInvoice);
      setMessage('Invoice created successfully.');
      setShowCreateModal(false);
      setNewInvoice({ plan: 'Starter', status: 'Pending', description: '' });
      fetchInvoices();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to create invoice');
    } finally {
      setCreating(false);
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await api.put(`/invoices/${id}`, { status: 'Paid' });
      setInvoices((prev) => prev.map((inv) => (inv._id === id ? { ...inv, status: 'Paid' } : inv)));
      setMessage('Invoice marked as Paid.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update invoice');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this invoice permanently?')) return;
    try {
      await api.delete(`/invoices/${id}`);
      setInvoices((prev) => prev.filter((inv) => inv._id !== id));
      setMessage('Invoice deleted.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete invoice');
    }
  };

  const handleDownload = (inv) => {
    const content = `INVOICE\n--------------------\nInvoice #: ${inv.invoiceNumber}\nPlan: ${inv.plan}\nAmount: ₹${inv.amount}\nStatus: ${inv.status}\nDescription: ${inv.description}\nBilling Date: ${new Date(inv.billingDate).toLocaleDateString()}\nDue Date: ${inv.dueDate ? new Date(inv.dueDate).toLocaleDateString() : 'N/A'}\n`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${inv.invoiceNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = invoices.filter((inv) => {
    const query = search.toLowerCase();
    const matchesSearch =
      (inv.invoiceNumber || '').toLowerCase().includes(query) ||
      (inv.plan || '').toLowerCase().includes(query) ||
      (inv.user?.name || '').toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold mb-1">Invoices</h2>
          <p className="text-slate-500 dark:text-slate-400">View and manage your billing invoices.</p>
        </div>
        <button onClick={() => setShowCreateModal(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Invoice
        </button>
      </div>

      {message && (
        <div className="glass-card p-3 text-sm border-l-4 border-primary-500 animate-fade-in">{message}</div>
      )}

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap gap-4 items-center">
        <div className="input-wrapper flex-1 min-w-[200px]">
          <span className="input-icon"><Search className="w-5 h-5" /></span>
          <input
            type="text"
            placeholder="Search invoices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-auto">
          <option value="All">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>
      </div>

      <div className="glass-card p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <th className="py-3 pr-4">Invoice #</th>
              {isAdminOrManager && <th className="py-3 pr-4">User</th>}
              {isAdminOrManager && <th className="py-3 pr-4">Email</th>}
              <th className="py-3 pr-4">Plan</th>
              <th className="py-3 pr-4">Amount</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Date</th>
              <th className="py-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan="8" className="py-8 text-center text-slate-500">
                <Receipt className="w-8 h-8 mx-auto mb-2 opacity-50" /> No invoices found.
              </td></tr>
            )}
            {filtered.map((inv) => (
              <tr key={inv._id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-primary-500/5 transition-colors">
                <td className="py-3 pr-4 font-medium">{inv.invoiceNumber || 'N/A'}</td>
                {isAdminOrManager && <td className="py-3 pr-4">{inv.user?.name || 'N/A'}</td>}
                {isAdminOrManager && <td className="py-3 pr-4">{inv.user?.email || 'N/A'}</td>}
                <td className="py-3 pr-4">{inv.plan || 'N/A'}</td>
                <td className="py-3 pr-4">₹{inv.amount ?? 0}</td>
                <td className="py-3 pr-4"><StatusBadge status={inv.status} /></td>
                <td className="py-3 pr-4">{inv.billingDate ? new Date(inv.billingDate).toLocaleDateString() : 'N/A'}</td>
                <td className="py-3 pr-4">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleDownload(inv)} title="Download" className="p-2 rounded-lg hover:bg-primary-500/10 text-primary-500 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    {isAdminOrManager && inv.status !== 'Paid' && (
                      <button onClick={() => handleMarkPaid(inv._id)} title="Mark as Paid" className="p-2 rounded-lg hover:bg-emerald-500/10 text-emerald-500 transition-colors">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                    )}
                    {isAdminOrManager && (
                      <button onClick={() => handleDelete(inv._id)} title="Delete" className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Invoice Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4" onClick={() => setShowCreateModal(false)}>
          <div className="glass-card p-6 w-full max-w-md animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold mb-4">Create New Invoice</h3>
            <form onSubmit={handleCreateInvoice} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Plan</label>
                <select
                  value={newInvoice.plan}
                  onChange={(e) => setNewInvoice({ ...newInvoice, plan: e.target.value })}
                  className="input-field"
                >
                  <option value="Free">Free (₹0)</option>
                  <option value="Starter">Starter (₹750)</option>
                  <option value="Pro">Pro (₹2400)</option>
                  <option value="Enterprise">Enterprise (₹8200)</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Status</label>
                <select
                  value={newInvoice.status}
                  onChange={(e) => setNewInvoice({ ...newInvoice, status: e.target.value })}
                  className="input-field"
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Monthly subscription charge"
                  value={newInvoice.description}
                  onChange={(e) => setNewInvoice({ ...newInvoice, description: e.target.value })}
                  className="input-field"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={creating} className="btn-primary flex-1 disabled:opacity-60">
                  {creating ? 'Creating...' : 'Create Invoice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoicesPage;
