import React, { useState } from 'react';
import { UserCircle, Mail, Building2, Lock, Shield, CheckCircle, Save } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, updateUserData } = useAuth();
  const [formData, setFormData] = useState({ name: user?.name || '', company: user?.company || '', password: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setErrorMsg('');
    try {
      const payload = { name: formData.name, company: formData.company };
      if (formData.password) payload.password = formData.password;

      const { data } = await api.put('/users/profile', payload);
      updateUserData(data);
      setMessage('Profile updated successfully.');
      setFormData({ ...formData, password: '' });
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const roleStyles = {
    admin: 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300',
    manager: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
    user: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-extrabold mb-1">Profile Settings</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage your personal information and account details.</p>
      </div>

      <div className="glass-card p-6 flex items-center gap-4 animate-slide-up">
        <div className="w-20 h-20 rounded-full bg-gradient-main flex items-center justify-center text-white text-3xl font-bold shadow-glow">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 className="text-xl font-bold">{user?.name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
          <span className={`inline-flex items-center gap-1 mt-2 px-3 py-1 rounded-full text-xs font-bold capitalize ${roleStyles[user?.role]}`}>
            <Shield className="w-3 h-3" /> {user?.role}
          </span>
        </div>
      </div>

      {message && (
        <div className="glass-card p-3 text-sm border-l-4 border-emerald-500 animate-fade-in flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-500" /> {message}
        </div>
      )}
      {errorMsg && (
        <div className="glass-card p-3 text-sm border-l-4 border-red-500 animate-fade-in text-red-500">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div>
          <label className="text-sm font-medium mb-1 block">Full Name</label>
          <div className="input-wrapper">
            <span className="input-icon"><UserCircle className="w-5 h-5" /></span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">Email Address</label>
          <div className="input-wrapper">
            <span className="input-icon"><Mail className="w-5 h-5" /></span>
            <input type="email" value={user?.email} disabled className="input-field opacity-60 cursor-not-allowed" />
          </div>
          <p className="text-xs text-slate-400 mt-1">Email address cannot be changed.</p>
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">Company</label>
          <div className="input-wrapper">
            <span className="input-icon"><Building2 className="w-5 h-5" /></span>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your company name"
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">New Password</label>
          <div className="input-wrapper">
            <span className="input-icon"><Lock className="w-5 h-5" /></span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Leave blank to keep current password"
              className="input-field"
              minLength={6}
            />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary flex items-center justify-center gap-2 disabled:opacity-60">
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
