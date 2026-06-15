import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Mail, Lock, User, Building2, Eye, EyeOff, Sun, Moon, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const RegisterPage = () => {
  const { register, loading, error } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    company: '',
    role: 'user',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [localError, setLocalError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setSuccessMsg('');

    if (!formData.email.toLowerCase().endsWith('@gmail.com')) {
      setLocalError('Please use a valid @gmail.com email address');
      return;
    }
    if (formData.password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    const { confirmPassword, ...payload } = formData;
    const result = await register(payload);
    if (result.success) {
      setSuccessMsg('Registration successful! Redirecting to Sign In...');
      setTimeout(() => navigate('/login'), 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50 dark:bg-[#0a0a1a] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 p-3 rounded-xl glass-card hover:scale-110 transition-transform z-10"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      <div className="relative glass-card w-full max-w-md p-8 animate-slide-up">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-main flex items-center justify-center shadow-glow">
              <CreditCard className="w-7 h-7 text-white" />
            </div>
          </Link>
          <h1 className="text-2xl font-extrabold gradient-text">Create your account</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Start managing billing the modern way</p>
        </div>

        {(localError || error) && (
          <div className="mb-4 p-3 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-300 text-sm text-center">
            {localError || error}
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300 text-sm text-center">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="input-wrapper">
            <span className="input-icon"><User className="w-5 h-5" /></span>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div className="input-wrapper">
            <span className="input-icon"><Mail className="w-5 h-5" /></span>
            <input
              type="email"
              name="email"
              placeholder="you@gmail.com"
              required
              value={formData.email}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div className="input-wrapper">
            <span className="input-icon"><Building2 className="w-5 h-5" /></span>
            <input
              type="text"
              name="company"
              placeholder="Company Name (optional)"
              value={formData.company}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block text-slate-600 dark:text-slate-300">
              Account Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="input-field"
            >
              <option value="user">User</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="input-wrapper">
            <span className="input-icon"><Lock className="w-5 h-5" /></span>
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password (min 6 characters)"
              required
              value={formData.password}
              onChange={handleChange}
              className="input-field has-right-icon"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="input-icon-toggle"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="input-wrapper">
            <span className="input-icon"><Lock className="w-5 h-5" /></span>
            <input
              type={showConfirm ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Confirm Password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="input-field has-right-icon"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="input-icon-toggle"
              tabIndex={-1}
            >
              {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? 'Creating account...' : 'Register'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-500 font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
