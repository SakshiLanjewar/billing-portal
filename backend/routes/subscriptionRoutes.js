const express = require('express');
const router = express.Router();
const {
  getMySubscription,
  getAllSubscriptions,
  upgradePlan,
  cancelSubscription,
} = require('../controllers/subscriptionController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/me', protect, getMySubscription);
router.get('/', protect, authorize('admin', 'manager'), getAllSubscriptions);
router.put('/upgrade', protect, upgradePlan);
router.put('/cancel', protect, cancelSubscription);

module.exports = router;
