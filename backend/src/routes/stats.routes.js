const express = require('express');
const router = express.Router();
const User = require('../models/user.model');

// Public — returns aggregate counts. Used by the marketing home page.
// Cheap: four count queries + one distinct. Cached in-memory for 60s.
let cache = null;
let cacheAt = 0;
const TTL_MS = 60_000;

router.get('/public', async (req, res) => {
  try {
    if (cache && Date.now() - cacheAt < TTL_MS) {
      return res.json({ success: true, data: cache, cached: true });
    }

    const [players, coaches, stores, deliveryPartners, cities] = await Promise.all([
      User.countDocuments({ role: 'user' }).catch(() => 0),
      User.countDocuments({ role: 'coach', status: 'active' }).catch(() => 0),
      User.countDocuments({ role: 'seller', status: 'active' }).catch(() => 0),
      User.countDocuments({ role: 'delivery', status: 'active' }).catch(() => 0),
      User.distinct('city', { city: { $exists: true, $ne: null, $ne: '' } }).then(a => a.length).catch(() => 0),
    ]);

    cache = { players, coaches, stores, deliveryPartners, cities, updatedAt: new Date().toISOString() };
    cacheAt = Date.now();
    res.json({ success: true, data: cache, cached: false });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
