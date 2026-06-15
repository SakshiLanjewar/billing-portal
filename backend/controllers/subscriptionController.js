const Subscription = require('../models/Subscription');
const User = require('../models/User');
const Invoice = require('../models/Invoice');

const PLAN_PRICES = {
  Free: 0,
  Starter: 750,
  Pro: 2400,
  Enterprise: 8200,
};

// @desc    Get current user's subscription
// @route   GET /api/subscriptions/me
// @access  Private
const getMySubscription = async (req, res) => {
  try {
    let subscription = await Subscription.findOne({ user: req.user._id });
    if (!subscription) {
      subscription = await Subscription.create({
        user: req.user._id,
        plan: 'Free',
        status: 'Active',
        renewalDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      });
    }
    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all subscriptions (Admin/Manager)
// @route   GET /api/subscriptions
// @access  Private/Admin/Manager
const getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find().populate('user', 'name email company role');
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upgrade/Downgrade plan
// @route   PUT /api/subscriptions/upgrade
// @access  Private
const upgradePlan = async (req, res) => {
  try {
    const { plan } = req.body;
    if (!['Free', 'Starter', 'Pro', 'Enterprise'].includes(plan)) {
      return res.status(400).json({ message: 'Invalid plan selected' });
    }

    let subscription = await Subscription.findOne({ user: req.user._id });
    if (!subscription) {
      subscription = new Subscription({ user: req.user._id });
    }

    subscription.plan = plan;
    subscription.status = 'Active';
    subscription.startDate = new Date();
    subscription.renewalDate = new Date(new Date().setMonth(new Date().getMonth() + 1));
    await subscription.save();

    // Update user's plan field too
    await User.findByIdAndUpdate(req.user._id, { plan });

    // Generate invoice for the new plan
    const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    await Invoice.create({
      user: req.user._id,
      invoiceNumber,
      plan,
      amount: PLAN_PRICES[plan],
      status: plan === 'Free' ? 'Paid' : 'Pending',
      dueDate: new Date(new Date().setDate(new Date().getDate() + 14)),
      description: `Subscription change to ${plan} plan`,
    });

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel subscription
// @route   PUT /api/subscriptions/cancel
// @access  Private
const cancelSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({ user: req.user._id });
    if (!subscription) return res.status(404).json({ message: 'Subscription not found' });

    subscription.status = 'Cancelled';
    subscription.autoRenew = false;
    await subscription.save();

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMySubscription, getAllSubscriptions, upgradePlan, cancelSubscription };
