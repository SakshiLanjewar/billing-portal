import React, { useEffect, useState } from 'react';
import {
  Users,
  IndianRupee,
  Receipt,
  Activity,
  CreditCard,
  TrendingUp,
  AlertCircle,
  PackageCheck,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';

const COLORS = ['#7c3aed', '#2563eb', '#06b6d4', '#ec4899'];

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const HomePage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const isAdminOrManager = user?.role === 'admin' || user?.role === 'manager';

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/dashboard/stats');
        setStats(data);
      } catch (err) {
        setErrorMsg(err.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="glass-card p-6 text-center text-red-500">
        <AlertCircle className="w-8 h-8 mx-auto mb-2" />
        {errorMsg}
      </div>
    );
  }

  if (isAdminOrManager) {
    const VALID_PLANS = ['Free', 'Starter', 'Pro', 'Enterprise'];
    const planData = (stats.planDistribution || [])
      .filter((p) => VALID_PLANS.includes(p._id))
      .map((p) => ({ name: p._id, value: p.count }));
    const revenueData = (stats.revenueTrend || []).map((r) => ({
      month: monthNames[(r._id - 1 + 12) % 12],
      revenue: r.total,
    }));

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={<Users className="w-6 h-6" />} label="Total Users" value={stats.totalUsers} delay={0} />
          <StatCard icon={<IndianRupee className="w-6 h-6" />} label="Total Revenue" value={`₹${stats.totalRevenue}`} gradient="bg-gradient-pink" delay={0.05} />
          <StatCard icon={<Receipt className="w-6 h-6" />} label="Pending Invoices" value={stats.pendingInvoices} gradient="bg-gradient-main" delay={0.1} />
          <StatCard icon={<Activity className="w-6 h-6" />} label="Active Subscriptions" value={stats.activeSubscriptions} gradient="bg-gradient-pink" delay={0.15} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="glass-card p-6 lg:col-span-2 animate-slide-up">
            <h3 className="font-bold text-lg mb-4">Revenue Trend (Paid Invoices)</h3>
            {revenueData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={revenueData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `₹${value}`} width={55} />
                  <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
                  <Legend />
                  <Bar dataKey="revenue" fill="#7c3aed" radius={[8, 8, 0, 0]} name="Revenue (₹)" maxBarSize={60} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-slate-500 dark:text-slate-400 py-16">No revenue data yet. Create some paid invoices!</p>
            )}
          </div>

          <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="font-bold text-lg mb-4">Plan Distribution</h3>
            {planData.length > 0 ? (
              <div className="relative">
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={planData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={3}
                    >
                      {planData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value, name) => [`${value} user(s)`, name]}
                      position={{ y: 0 }}
                      wrapperStyle={{ zIndex: 50 }}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={48}
                      iconType="circle"
                      formatter={(value, entry) => `${value} (${entry.payload.value})`}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center total label inside the donut */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ top: '-7%' }}>
                  <div className="text-center">
                    <p className="text-2xl font-extrabold gradient-text">
                      {planData.reduce((sum, p) => sum + p.value, 0)}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Total Users</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-center text-slate-500 dark:text-slate-400 py-16">No subscription data yet.</p>
            )}
          </div>
        </div>

        <div className="glass-card p-6 animate-slide-up">
          <h3 className="font-bold text-lg mb-4">Recent Invoices</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                  <th className="py-3 pr-4">Invoice #</th>
                  <th className="py-3 pr-4">User</th>
                  <th className="py-3 pr-4">Plan</th>
                  <th className="py-3 pr-4">Amount</th>
                  <th className="py-3 pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {(stats.recentInvoices || []).length === 0 && (
                  <tr><td colSpan="5" className="py-6 text-center text-slate-500">No invoices found.</td></tr>
                )}
                {(stats.recentInvoices || []).map((inv) => (
                  <tr key={inv._id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-primary-500/5 transition-colors">
                    <td className="py-3 pr-4 font-medium">{inv.invoiceNumber}</td>
                    <td className="py-3 pr-4">{inv.user?.name || 'N/A'}</td>
                    <td className="py-3 pr-4">{inv.plan}</td>
                    <td className="py-3 pr-4">₹{inv.amount}</td>
                    <td className="py-3 pr-4"><StatusBadge status={inv.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Regular user view
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<PackageCheck className="w-6 h-6" />} label="Current Plan" value={stats.currentPlan} delay={0} />
        <StatCard icon={<Activity className="w-6 h-6" />} label="Subscription Status" value={stats.subscriptionStatus} gradient="bg-gradient-pink" delay={0.05} />
        <StatCard icon={<IndianRupee className="w-6 h-6" />} label="Total Spent" value={`₹${stats.totalSpent}`} gradient="bg-gradient-main" delay={0.1} />
        <StatCard icon={<Receipt className="w-6 h-6" />} label="Pending Amount" value={`₹${stats.pendingAmount}`} gradient="bg-gradient-pink" delay={0.15} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 lg:col-span-2 animate-slide-up">
          <h3 className="font-bold text-lg mb-4">Recent Invoices</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                  <th className="py-3 pr-4">Invoice #</th>
                  <th className="py-3 pr-4">Plan</th>
                  <th className="py-3 pr-4">Amount</th>
                  <th className="py-3 pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {(stats.recentInvoices || []).length === 0 && (
                  <tr><td colSpan="4" className="py-6 text-center text-slate-500">No invoices yet.</td></tr>
                )}
                {(stats.recentInvoices || []).map((inv) => (
                  <tr key={inv._id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-primary-500/5 transition-colors">
                    <td className="py-3 pr-4 font-medium">{inv.invoiceNumber}</td>
                    <td className="py-3 pr-4">{inv.plan}</td>
                    <td className="py-3 pr-4">₹{inv.amount}</td>
                    <td className="py-3 pr-4"><StatusBadge status={inv.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-6 animate-slide-up flex flex-col" style={{ animationDelay: '0.1s' }}>
          <div className="flex-1">
            <div className="w-14 h-14 rounded-2xl bg-gradient-main flex items-center justify-center text-white mb-4 shadow-glow">
              <CreditCard className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg mb-2">You're on the {stats.currentPlan} plan</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              {stats.renewalDate
                ? `Renews on ${new Date(stats.renewalDate).toLocaleDateString()}`
                : 'No renewal date set'}
            </p>
          </div>
          <a href="/app/plans" className="btn-primary text-center flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" /> Upgrade Plan
          </a>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
