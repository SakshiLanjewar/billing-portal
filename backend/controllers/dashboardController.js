const User = require('../models/User');
const Invoice = require('../models/Invoice');
const Subscription = require('../models/Subscription');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getStats = async (req, res) => {
  try {
    if (req.user.role === 'admin' || req.user.role === 'manager') {
      const totalUsers = await User.countDocuments();
      const totalRevenue = await Invoice.aggregate([
        { $match: { status: 'Paid' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]);
      const pendingInvoices = await Invoice.countDocuments({ status: 'Pending' });
      const activeSubscriptions = await Subscription.countDocuments({ status: 'Active' });

      const planDistribution = await Subscription.aggregate([
        { $match: { plan: { $in: ['Free', 'Starter', 'Pro', 'Enterprise'] } } },
        { $group: { _id: '$plan', count: { $sum: 1 } } },
      ]);

      const recentInvoices = await Invoice.find()
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .limit(5);

      // Revenue by month (last 6 months) - simplified mock-friendly aggregation
      const revenueTrend = await Invoice.aggregate([
        { $match: { status: 'Paid' } },
        {
          $group: {
            _id: { $month: '$createdAt' },
            total: { $sum: '$amount' },
          },
        },
        { $sort: { _id: 1 } },
      ]);

      return res.json({
        totalUsers,
        totalRevenue: totalRevenue[0]?.total || 0,
        pendingInvoices,
        activeSubscriptions,
        planDistribution,
        recentInvoices,
        revenueTrend,
      });
    } else {
      const subscription = await Subscription.findOne({ user: req.user._id });
      const invoices = await Invoice.find({ user: req.user._id }).sort({ createdAt: -1 });
      const totalSpent = invoices
        .filter((inv) => inv.status === 'Paid')
        .reduce((acc, inv) => acc + inv.amount, 0);
      const pendingAmount = invoices
        .filter((inv) => inv.status === 'Pending')
        .reduce((acc, inv) => acc + inv.amount, 0);

      return res.json({
        currentPlan: subscription?.plan || 'Free',
        subscriptionStatus: subscription?.status || 'Active',
        renewalDate: subscription?.renewalDate,
        totalSpent,
        pendingAmount,
        totalInvoices: invoices.length,
        recentInvoices: invoices.slice(0, 5),
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStats };
