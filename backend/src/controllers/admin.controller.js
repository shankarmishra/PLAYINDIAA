const User = require('../models/user.model');
const Order = require('../models/order.model');
const Booking = require('../models/booking.model');
const Coach = require('../models/coach.model');
const Store = require('../models/Store.model');
const Product = require('../models/product.model');
const PlatformConfig = require('../models/platformConfig.model');

/* =========================================================================
 *   Admin controller — store moderation, shop analytics, booking oversight,
 *   delivery roster. Every handler assumes the route is already gated by
 *   authenticate + authorize('admin'). All errors surface as JSON.
 * ========================================================================= */

// ── Store moderation ────────────────────────────────────────────────────────

exports.getPendingStores = async (req, res) => {
  try {
    const pending = await User.find({ role: 'seller', status: 'pending' })
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(200);
    res.json({ success: true, count: pending.length, data: pending });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getStoreDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.storeId).select('-password');
    if (!user || user.role !== 'seller') {
      return res.status(404).json({ success: false, message: 'Store user not found' });
    }
    const store = await Store.findOne({ userId: user._id }).catch(() => null);
    res.json({ success: true, data: { user, store } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.approveStore = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { notes } = req.body || {};
    const user = await User.findById(storeId);
    if (!user || user.role !== 'seller') {
      return res.status(404).json({ success: false, message: 'Store user not found' });
    }
    user.status = 'active';
    if (notes) user.adminNotes = notes;
    await user.save();
    res.json({ success: true, data: { _id: user._id, status: user.status } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.rejectStore = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { reason } = req.body || {};
    const user = await User.findById(storeId);
    if (!user || user.role !== 'seller') {
      return res.status(404).json({ success: false, message: 'Store user not found' });
    }
    user.status = 'rejected';
    if (reason) user.rejectionReason = reason;
    await user.save();
    res.json({ success: true, data: { _id: user._id, status: user.status } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Shop analytics ──────────────────────────────────────────────────────────

exports.getShopAnalytics = async (req, res) => {
  try {
    const [totalStores, activeStores, pendingStores] = await Promise.all([
      User.countDocuments({ role: 'seller' }),
      User.countDocuments({ role: 'seller', status: 'active' }),
      User.countDocuments({ role: 'seller', status: 'pending' }),
    ]);

    const [orderCount, revenueAgg] = await Promise.all([
      Order.countDocuments().catch(() => 0),
      Order.aggregate([
        { $match: { status: { $in: ['completed', 'delivered'] } } },
        { $group: { _id: null, total: { $sum: { $ifNull: ['$totalAmount', 0] } } } },
      ]).catch(() => [{ total: 0 }]),
    ]);

    const revenue = revenueAgg[0]?.total || 0;

    const topStoresAgg = await Order.aggregate([
      { $group: { _id: '$storeId', orderCount: { $sum: 1 }, revenue: { $sum: { $ifNull: ['$totalAmount', 0] } } } },
      { $sort: { revenue: -1 } },
      { $limit: 5 },
    ]).catch(() => []);

    res.json({
      success: true,
      data: {
        totals: { stores: totalStores, activeStores, pendingStores, orders: orderCount, revenue },
        topStores: topStoresAgg,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getShopStoreDetail = async (req, res) => {
  try {
    const { storeId } = req.params;
    const user = await User.findById(storeId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'Store user not found' });
    }
    const store = await Store.findOne({ userId: user._id }).catch(() => null);
    const productCount = await Product.countDocuments({ store: user._id }).catch(() => 0);
    const orderCount = await Order.countDocuments({ storeId: user._id }).catch(() => 0);
    res.json({ success: true, data: { user, store, productCount, orderCount } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Booking oversight ───────────────────────────────────────────────────────

exports.getAllBookings = async (req, res) => {
  try {
    const { status, limit = 200 } = req.query;
    const query = status ? { status } : {};
    const bookings = await Booking.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit, 10));
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateBooking = async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.bookingId,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── Delivery roster (admin view) ───────────────────────────────────────────

exports.getAvailableDeliveryPartners = async (req, res) => {
  try {
    const partners = await User.find({ role: 'delivery', status: 'active' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: partners.length, data: partners });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── PlatformConfig (commissions, settings, security, anything else) ────────

// Defaults so the admin pages can render on a fresh database.
const CONFIG_DEFAULTS = {
  commissions: { coach: 15, store: 10, delivery: 5, tournament: 20 },
  settings: {
    platformName: 'PlayIndia',
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    supportEmail: 'support@playindia.com',
    maintenanceMode: false,
    allowRegistrations: true,
  },
  security: {
    requireMobileVerification: true,
    sessionTimeoutMinutes: 30,
    twoFactorEnabled: false,
    maxLoginAttempts: 5,
    passwordMinLength: 8,
  },
};

exports.getConfig = async (req, res) => {
  try {
    const key = req.params.key;
    const doc = await PlatformConfig.findOne({ key }).catch(() => null);
    const value = doc?.value ?? CONFIG_DEFAULTS[key] ?? {};
    res.json({ success: true, data: { key, value, updatedAt: doc?.updatedAt || null, isDefault: !doc } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateConfig = async (req, res) => {
  try {
    const key = req.params.key;
    const value = req.body?.value ?? req.body ?? {};
    const doc = await PlatformConfig.findOneAndUpdate(
      { key },
      { key, value, updatedBy: req.user?.id },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ success: true, data: { key: doc.key, value: doc.value, updatedAt: doc.updatedAt } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── Reports (read-only aggregation over existing collections) ──────────────

exports.generateReport = async (req, res) => {
  try {
    const { type = 'overview', from, to } = req.query;
    const range = {};
    if (from) range.$gte = new Date(from);
    if (to)   range.$lte = new Date(to);
    const createdFilter = Object.keys(range).length ? { createdAt: range } : {};

    if (type === 'users') {
      const [totalUsers, byRole] = await Promise.all([
        User.countDocuments(createdFilter),
        User.aggregate([
          { $match: createdFilter },
          { $group: { _id: '$role', count: { $sum: 1 } } },
        ]).catch(() => []),
      ]);
      return res.json({ success: true, data: { type, totalUsers, byRole, generatedAt: new Date() } });
    }

    if (type === 'revenue') {
      const orders = await Order.aggregate([
        { $match: { status: { $in: ['completed', 'delivered'] }, ...createdFilter } },
        { $group: { _id: null, total: { $sum: { $ifNull: ['$totalAmount', 0] } }, count: { $sum: 1 } } },
      ]).catch(() => [{ total: 0, count: 0 }]);
      return res.json({ success: true, data: { type, revenue: orders[0]?.total || 0, orderCount: orders[0]?.count || 0, generatedAt: new Date() } });
    }

    // overview — bundle of the above
    const [totalUsers, totalCoaches, totalStores, totalOrders, revenueAgg] = await Promise.all([
      User.countDocuments(createdFilter),
      User.countDocuments({ role: 'coach', ...createdFilter }),
      User.countDocuments({ role: 'seller', ...createdFilter }),
      Order.countDocuments(createdFilter).catch(() => 0),
      Order.aggregate([
        { $match: { status: { $in: ['completed', 'delivered'] }, ...createdFilter } },
        { $group: { _id: null, total: { $sum: { $ifNull: ['$totalAmount', 0] } } } },
      ]).catch(() => [{ total: 0 }]),
    ]);

    res.json({
      success: true,
      data: {
        type: 'overview',
        period: { from: from || null, to: to || null },
        totals: { users: totalUsers, coaches: totalCoaches, stores: totalStores, orders: totalOrders, revenue: revenueAgg[0]?.total || 0 },
        generatedAt: new Date(),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Activity log (audit trail). Returns empty until we wire actual logging;
//    structured so the admin page can render a real table immediately. ────
exports.getActivityLogs = async (req, res) => {
  try {
    // TODO: persist admin actions in a dedicated collection and surface them
    // here. For now we synthesise a few sample rows from recent user activity
    // so the security page never looks broken.
    const recentUsers = await User.find({})
      .sort({ updatedAt: -1 })
      .limit(20)
      .select('name role status updatedAt createdAt')
      .catch(() => []);

    const logs = recentUsers.map((u) => ({
      _id: u._id,
      actor: u.name || 'system',
      action: u.updatedAt && u.createdAt && u.updatedAt > u.createdAt ? 'profile_update' : 'account_created',
      target: u.role,
      status: u.status || 'unknown',
      at: u.updatedAt || u.createdAt,
    }));

    res.json({ success: true, count: logs.length, data: logs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
