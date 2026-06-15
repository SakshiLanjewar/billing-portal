import React, { useEffect, useState } from 'react';
import { CreditCard, Calendar, RefreshCw, XCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import api from '../utils/api';
import StatusBadge from '../components/StatusBadge';

const PLAN_PRICES = { Free: 0, Starter: 750, Pro: 2400, Enterprise: 8200 };

const BillingPage = () => {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState('');

  const fetchSubscription = async () => {
    try {
      const { data } = await api.get('/subscriptions/me');
      setSubscription(data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to load subscription');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, []);

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription?')) return;
    setActionLoading(true);
    try {
      const { data } = await api.put('/subscriptions/cancel');
      setSubscription(data);
      setMessage('Subscription cancelled successfully.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to cancel subscription');
    } finally {
      setActionLoading(false);
    }
  };

  const handleRenew = async () => {
    setActionLoading(true);
    try {
      const { data } = await api.put('/subscriptions/upgrade', { plan: subscription.plan });
      setSubscription(data);
      setMessage('Subscription renewed successfully.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to renew subscription');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const price = PLAN_PRICES[subscription?.plan] ?? 0;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-extrabold mb-1">Billing Overview</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage your subscription and billing preferences.</p>
      </div>

      {message && (
        <div className="glass-card p-4 flex items-center gap-2 text-sm border-l-4 border-primary-500 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-primary-500 flex-shrink-0" /> {message}
        </div>
      )}

      <div className="glass-card p-6 animate-slide-up">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-main flex items-center justify-center text-white shadow-glow">
              <CreditCard className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Current Plan</p>
              <h3 className="text-2xl font-extrabold gradient-text">{subscription?.plan}</h3>
            </div>
          </div>
          <StatusBadge status={subscription?.status} />
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          <div className="glass-card p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Monthly Cost</p>
            <p className="text-xl font-bold">₹{price}/mo</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3" /> Renewal Date
            </p>
            <p className="text-xl font-bold">
              {subscription?.renewalDate ? new Date(subscription.renewalDate).toLocaleDateString() : 'N/A'}
            </p>
          </div>
          <div className="glass-card p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Auto Renew</p>
            <p className="text-xl font-bold">{subscription?.autoRenew ? 'Enabled' : 'Disabled'}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <a href="/app/plans" className="btn-primary flex items-center gap-2">
            <RefreshCw className="w-4 h-4" /> Change Plan
          </a>
          {subscription?.status === 'Active' ? (
            <button onClick={handleCancel} disabled={actionLoading} className="btn-secondary flex items-center gap-2 !border-red-400 !text-red-500 disabled:opacity-60">
              <XCircle className="w-4 h-4" /> Cancel Subscription
            </button>
          ) : (
            <button onClick={handleRenew} disabled={actionLoading} className="btn-secondary flex items-center gap-2 disabled:opacity-60">
              <RefreshCw className="w-4 h-4" /> Renew Subscription
            </button>
          )}
        </div>
      </div>

      <div className="glass-card p-6 flex items-start gap-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
        <div>
          <h4 className="font-bold mb-1">Billing Notes</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            This is a demo billing portal. No real payment is processed. Plan changes generate
            invoices instantly which can be viewed in the Invoices section.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;
