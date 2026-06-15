const express = require('express');
const router = express.Router();
const {
  getInvoices,
  createInvoice,
  updateInvoice,
  deleteInvoice,
} = require('../controllers/invoiceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, getInvoices);
router.post('/', protect, createInvoice);
router.put('/:id', protect, authorize('admin', 'manager'), updateInvoice);
router.delete('/:id', protect, authorize('admin', 'manager'), deleteInvoice);

module.exports = router;
