const express = require('express');
const router = express.Router();
const { authenticate: protect, authorize } = require('../middleware/auth.middleware');
const admin = require('../controllers/admin.controller');

// All routes here require an authenticated admin operator.
router.use(protect);
router.use(authorize('admin'));

// Store moderation
router.get('/stores/pending', admin.getPendingStores);
router.get('/stores/:storeId/details', admin.getStoreDetails);
router.post('/stores/:storeId/approve', admin.approveStore);
router.post('/stores/:storeId/reject', admin.rejectStore);

// Shop analytics
router.get('/shop/analytics', admin.getShopAnalytics);
router.get('/shop/stores/:storeId', admin.getShopStoreDetail);

// Booking oversight
router.get('/bookings', admin.getAllBookings);
router.put('/bookings/:bookingId', admin.updateBooking);

// Delivery roster (mirror at /api/delivery/available — frontend convenience)
router.get('/delivery/available', admin.getAvailableDeliveryPartners);

// Platform config — commissions, settings, security panels
router.get('/config/:key', admin.getConfig);
router.put('/config/:key', admin.updateConfig);

// Reports — read-only aggregation
router.get('/reports/generate', admin.generateReport);

// Activity log — audit trail
router.get('/security/logs', admin.getActivityLogs);

module.exports = router;
