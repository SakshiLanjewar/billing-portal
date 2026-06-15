const Invoice = require('../models/Invoice');

const PLAN_PRICES = {
  Free: 0,
  Starter: 750,
  Pro: 2400,
  Enterprise: 8200,
};

// @desc    Get invoices (own for user, all for admin/manager)
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
  try {
    let invoices;
    if (req.user.role === 'admin' || req.user.role === 'manager') {
      invoices = await Invoice.find().populate('user', 'name email company').sort({ createdAt: -1 });
    } else {
      invoices = await Invoice.find({ user: req.user._id }).sort({ createdAt: -1 });
    }
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new invoice
// @route   POST /api/invoices
// @access  Private
const createInvoice = async (req, res) => {
  try {
    const { plan, status, description, userId } = req.body;

    const targetUser = (req.user.role === 'admin' || req.user.role === 'manager') && userId
      ? userId
      : req.user._id;

    const amount = PLAN_PRICES[plan] !== undefined ? PLAN_PRICES[plan] : 0;
    const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const invoice = await Invoice.create({
      user: targetUser,
      invoiceNumber,
      plan,
      amount,
      status: status || 'Pending',
      dueDate: new Date(new Date().setDate(new Date().getDate() + 14)),
      description: description || `${plan} plan subscription`,
    });

    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update invoice status
// @route   PUT /api/invoices/:id
// @access  Private/Admin/Manager
const updateInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    invoice.status = req.body.status || invoice.status;
    const updated = await invoice.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete invoice
// @route   DELETE /api/invoices/:id
// @access  Private/Admin
const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    await invoice.deleteOne();
    res.json({ message: 'Invoice removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getInvoices, createInvoice, updateInvoice, deleteInvoice };
