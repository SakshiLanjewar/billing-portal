import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CreditCard,
  Receipt,
  Package,
  Users,
  UserCircle,
  LogOut,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { to: '/app/home', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { to: '/app/billing', label: 'Billing Overview', icon: <CreditCard className="w-5 h-5" /> },
    { to: '/app/invoices', label: 'Invoices', icon: <Receipt className="w-5 h-5" /> },
    { to: '/app/plans', label: 'Plans & Pricing', icon: <Package className="w-5 h-5" /> },
  ];

  if (user?.role === 'admin' || user?.role === 'manager') {
    navItems.push({ to: '/app/users', label: 'Manage Users', icon: <Users className="w-5 h-5" /> });
  }

  navItems.push({ to: '/app/profile', label: 'Profile', icon: <UserCircle className="w-5 h-5" /> });

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0a0a1a] text-slate-900 dark:text-slate-100">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 glass z-40 transform transition-transform duration-300 flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-main flex items-center justify-center shadow-glow">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-extrabold gradient-text">BillFlow</span>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-main text-white shadow-glow'
                    : 'hover:bg-primary-500/10 text-slate-600 dark:text-slate-300'
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-700/50">
          <div className="glass-card p-3 mb-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-pink flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="font-semibold text-sm truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{user?.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl w-full font-medium text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-20 glass px-6 py-4 flex items-center justify-between">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden lg:block">
            <h1 className="text-lg font-bold">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Here's what's happening with your account today.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-main text-white shadow-glow">
              {user?.plan || 'Free'} Plan
            </span>
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl glass-card hover:scale-110 transition-transform"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 page-enter">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
