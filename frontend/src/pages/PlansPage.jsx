import React, { useEffect, useState } from 'react';
import { CheckCircle, Zap, Crown, Building2, Sparkles } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const PLANS = [
  {
    name: 'Free',
    price: 0,
    icon: <Sparkles className="w-7 h-7" />,
    desc: 'For individuals getting started',
    features: ['1 Project', 'Basic Dashboard', 'Email Support', 'Community Access'],
  },
  {
    name: 'Starter',
    price: 750,
    icon: <Zap className="w-7 h-7" />,
    desc: 'For small teams',
    features: ['5 Projects', 'Advanced Analytics', 'Priority Email Support', 'Invoice Export'],
  },
  {
    name: 'Pro',
    price: 2400,
    icon: <Crown className="w-7 h-7" />,
    desc: 'For growing businesses',
    features: ['Unlimited Projects', 'Team Management', '24/7 Chat Support', 'Custom Reports'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 8200,
    icon: <Building2 className="w-7 h-7" />,
    desc: 'For large organizations',
    features: ['Custom Integrations', 'Dedicated Manager', 'SLA Guarantee', 'Single Sign-On'],
  },
];

const PlansPage = () => {
  const { user, updateUserData } = useAuth();
  const [currentPlan, setCurrentPlan] = useState('Free');
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSub = async () => {
      try {
        const { data } = await api.get('/subscriptions/me');
        setCurrentPlan(data.plan);
      } catch (err) {
        setMessage(err.response?.data?.message || 'Failed to load subscription');
      } finally {
        setLoading(false);
      }
    };
    fetchSub();
  }, []);

  const handleUpgrade = async (plan) => {
    if (plan === currentPlan) return;
    setUpgrading(plan);
    try {
      const { data } = await api.put('/subscriptions/upgrade', { plan });
      setCurrentPlan(data.plan);
      updateUserData({ plan: data.plan });
      setMessage(`Successfully switched to the ${plan} plan!`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update plan');
    } finally {
      setUpgrading('');
    }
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
        <h2 className="text-2xl font-extrabold mb-1">Plans & Pricing</h2>
        <p className="text-slate-500 dark:text-slate-400">Choose the plan that's right for you. Switch anytime.</p>
      </div>

      {message && (
        <div className="glass-card p-3 text-sm border-l-4 border-primary-500 animate-fade-in flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-primary-500" /> {message}
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PLANS.map((plan, i) => {
          const isCurrent = plan.name === currentPlan;
          return (
            <div
              key={plan.name}
              className={`glass-card p-6 relative flex flex-col animate-slide-up ${plan.popular ? 'ring-2 ring-primary-500' : ''}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-main text-white text-xs font-bold shadow-glow">
                  Most Popular
                </div>
              )}
              {isCurrent && (
                <div className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-glow">
                  Current Plan
                </div>
              )}
              <div className="w-14 h-14 rounded-2xl bg-gradient-main flex items-center justify-center text-white mb-4 shadow-glow">
                {plan.icon}
              </div>
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{plan.desc}</p>
              <div className="text-3xl font-extrabold mb-4 gradient-text">
                ₹{plan.price}<span className="text-sm text-slate-500 dark:text-slate-400 font-medium">/mo</span>
              </div>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-cyan-500 flex-shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleUpgrade(plan.name)}
                disabled={isCurrent || upgrading === plan.name}
                className={`${isCurrent ? 'btn-secondary opacity-60 cursor-not-allowed' : 'btn-primary'} text-center disabled:opacity-60`}
              >
                {isCurrent ? 'Current Plan' : upgrading === plan.name ? 'Switching...' : `Switch to ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PlansPage;
