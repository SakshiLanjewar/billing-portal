import React, { useEffect, useState } from 'react';
import { Users, Search, Shield, X, CheckCircle } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const UsersPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', role: 'user', plan: 'Free', company: '' });
  const [saving, setSaving] = useState(false);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user permanently?')) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers((prev) => prev.filter((u) => u._id !== id));
      setMessage('User removed successfully.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const openEdit = (u) => {
    setEditingUser(u);
    setEditForm({ name: u.name, role: u.role, plan: u.plan, company: u.company || '' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put(`/users/${editingUser._id}`, editForm);
      setUsers((prev) => prev.map((u) => (u._id === editingUser._id ? { ...u, ...data } : u)));
      setMessage('User updated successfully.');
      setEditingUser(null);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update user');
    } finally {
      setSaving(false);
    }
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const roleStyles = {
    admin: 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300',
    manager: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
    user: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold mb-1 flex items-center gap-2">
          <Users className="w-6 h-6 text-primary-500" /> Manage Users
        </h2>
        <p className="text-slate-500 dark:text-slate-400">View, edit roles, and manage all users on the platform.</p>
      </div>

      {message && (
        <div className="glass-card p-3 text-sm border-l-4 border-primary-500 animate-fade-in flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-primary-500" /> {message}
        </div>
      )}

      <div className="glass-card p-4">
        <div className="input-wrapper">
          <span className="input-icon"><Search className="w-5 h-5" /></span>
          <input
            type="text"
            placeholder="Search by name, email, or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      <div className="glass-card p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
              <th className="py-3 pr-4">Name</th>
              <th className="py-3 pr-4">Email</th>
              <th className="py-3 pr-4">Role</th>
              <th className="py-3 pr-4">Plan</th>
              <th className="py-3 pr-4">Company</th>
              <th className="py-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan="6" className="py-8 text-center text-slate-500">No users found.</td></tr>
            )}
            {filtered.map((u) => (
              <tr key={u._id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-primary-500/5 transition-colors">
                <td className="py-3 pr-4 font-medium flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-pink flex items-center justify-center text-white text-xs font-bold">
                    {u.name.charAt(0).toUpperCase()}
                  </div>
                  {u.name}
                </td>
                <td className="py-3 pr-4">{u.email}</td>
                <td className="py-3 pr-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${roleStyles[u.role]}`}>{u.role}</span>
                </td>
                <td className="py-3 pr-4">{u.plan}</td>
                <td className="py-3 pr-4">{u.company || '-'}</td>
                <td className="py-3 pr-4">
                  {(() => {
                    const canEdit = currentUser?.role === 'admin' || (currentUser?.role === 'manager' && u.role === 'user');
                    const canDelete = currentUser?._id !== u._id && canEdit;
                    return (
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => canEdit && openEdit(u)}
                          disabled={!canEdit}
                          title={canEdit ? 'Edit user' : 'You do not have permission to edit this account'}
                          className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all duration-200 ${
                            canEdit
                              ? 'border-primary-400 text-primary-500 hover:bg-primary-500/10 cursor-pointer'
                              : 'border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-50'
                          }`}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => canDelete && handleDelete(u._id)}
                          disabled={!canDelete}
                          title={canDelete ? 'Remove user' : 'You do not have permission to remove this account'}
                          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                            canDelete
                              ? 'bg-red-500 hover:bg-red-600 text-white shadow-md cursor-pointer'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-50'
                          }`}
                        >
                          Remove
                        </button>
                      </div>
                    );
                  })()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4" onClick={() => setEditingUser(null)}>
          <div className="glass-card p-6 w-full max-w-md animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2"><Shield className="w-5 h-5 text-primary-500" /> Edit User</h3>
              <button onClick={() => setEditingUser(null)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Company</label>
                <input
                  type="text"
                  value={editForm.company}
                  onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Role</label>
                <select
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                  className="input-field"
                  disabled={currentUser?.role !== 'admin'}
                >
                  <option value="user">User</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Plan</label>
                <select
                  value={editForm.plan}
                  onChange={(e) => setEditForm({ ...editForm, plan: e.target.value })}
                  className="input-field"
                >
                  <option value="Free">Free</option>
                  <option value="Starter">Starter</option>
                  <option value="Pro">Pro</option>
                  <option value="Enterprise">Enterprise</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setEditingUser(null)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;
