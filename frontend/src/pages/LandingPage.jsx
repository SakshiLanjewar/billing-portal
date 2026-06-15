import React from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  Shield,
  BarChart3,
  Users,
  Zap,
  Globe,
  CheckCircle,
  ArrowRight,
  Sun,
  Moon,
  Sparkles,
  Lock,
  Receipt,
  TrendingUp,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const LandingPage = () => {
  const { theme, toggleTheme } = useTheme();

  const features = [
    {
      icon: <CreditCard className="w-7 h-7" />,
      title: 'Smart Billing & Invoicing',
      desc: 'Automated invoice generation with real-time payment status tracking.',
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: 'Role-Based Access Control',
      desc: 'Admin, Manager and User roles with granular permission levels.',
    },
    {
      icon: <BarChart3 className="w-7 h-7" />,
      title: 'Analytics Dashboard',
      desc: 'Beautiful charts and insights into revenue, users, and subscriptions.',
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: 'Team Management',
      desc: 'Manage your entire organization from a single, unified portal.',
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: 'Instant Plan Upgrades',
      desc: 'Switch between Free, Starter, Pro and Enterprise plans instantly.',
    },
    {
      icon: <Lock className="w-7 h-7" />,
      title: 'Secure Authentication',
      desc: 'JWT-based secure login with encrypted password storage.',
    },
  ];

  const plans = [
    { name: 'Free', price: '₹0', desc: 'For individuals getting started', features: ['1 Project', 'Basic Dashboard', 'Email Support'] },
    { name: 'Starter', price: '₹750', desc: 'For small teams', features: ['5 Projects', 'Advanced Analytics', 'Priority Email Support'], popular: false },
    { name: 'Pro', price: '₹2400', desc: 'For growing businesses', features: ['Unlimited Projects', 'Team Management', '24/7 Chat Support'], popular: true },
    { name: 'Enterprise', price: '₹8200', desc: 'For large organizations', features: ['Custom Integrations', 'Dedicated Manager', 'SLA Guarantee'] },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a1a] text-slate-900 dark:text-slate-100 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-main flex items-center justify-center shadow-glow">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold gradient-text">BillFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#features" className="hover:text-primary-500 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-primary-500 transition-colors">Pricing</a>
            <a href="#about" className="hover:text-primary-500 transition-colors">About</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl glass-card hover:scale-110 transition-transform"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <Link to="/login" className="btn-secondary !py-2 !px-4 hidden sm:block">Sign In</Link>
            <Link to="/register" className="btn-primary !py-2 !px-4">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 px-6 max-w-7xl mx-auto">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-400/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

        <div className="relative text-center max-w-3xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 text-sm font-semibold text-primary-600 dark:text-primary-300">
            <Sparkles className="w-4 h-4" /> Role-Based SaaS Billing Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Manage Billing,<br />
            <span className="gradient-text">Subscriptions & Teams</span><br />
            All in One Place
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
            BillFlow is a modern SaaS billing portal with role-based dashboards for Admins, Managers, and Users.
            Track invoices, manage subscriptions, and view analytics — all wrapped in a beautiful, premium UI.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/register" className="btn-primary flex items-center gap-2">
              Create Free Account <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="btn-secondary">Sign In</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
          {[
            { label: 'Active Users', value: '12,400+', icon: <Users className="w-5 h-5" /> },
            { label: 'Invoices Processed', value: '58,200+', icon: <Receipt className="w-5 h-5" /> },
            { label: 'Revenue Tracked', value: '₹17Cr+', icon: <TrendingUp className="w-5 h-5" /> },
            { label: 'Uptime', value: '99.9%', icon: <Globe className="w-5 h-5" /> },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-5 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex justify-center mb-2 text-primary-500">{stat.icon}</div>
              <div className="text-xl md:text-2xl font-extrabold gradient-text">{stat.value}</div>
              <div className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 max-w-7xl mx-auto py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Everything you need to <span className="gradient-text">run billing</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Built with the MERN stack and packed with premium features that scale with your business.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="glass-card p-6 animate-slide-up" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-main flex items-center justify-center text-white mb-4 shadow-glow">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-6 max-w-7xl mx-auto py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300">Choose a plan that fits your team. Upgrade or downgrade anytime.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`glass-card p-6 relative flex flex-col animate-slide-up ${plan.popular ? 'ring-2 ring-primary-500 scale-105' : ''}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-main text-white text-xs font-bold shadow-glow">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{plan.desc}</p>
              <div className="text-3xl font-extrabold mb-4 gradient-text">{plan.price}<span className="text-sm text-slate-500 dark:text-slate-400 font-medium">/mo</span></div>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-cyan-500 flex-shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <Link to="/register" className={plan.popular ? 'btn-primary text-center' : 'btn-secondary text-center'}>
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* About / CTA Section */}
      <section id="about" className="px-6 max-w-5xl mx-auto py-20">
        <div className="glass-card p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-pink opacity-10"></div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 relative">
            Ready to streamline your <span className="gradient-text">billing workflow?</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-xl mx-auto relative">
            Join thousands of teams using BillFlow to manage subscriptions, automate invoices,
            and gain real-time financial visibility — all with role-based dashboards tailored for your team.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 relative">
            <Link to="/register" className="btn-primary flex items-center gap-2">
              Register Now <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="btn-secondary">I already have an account</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
        <div className="flex items-center justify-center gap-2 mb-2">
          <CreditCard className="w-5 h-5 text-primary-500" />
          <span className="font-bold gradient-text">BillFlow</span>
        </div>
        © {new Date().getFullYear()} BillFlow. A demo MERN role-based SaaS billing portal.
      </footer>
    </div>
  );
};

export default LandingPage;
