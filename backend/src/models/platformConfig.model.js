const mongoose = require('mongoose');

// Generic key/value config store for admin-managed platform settings.
// Each section (commissions, security, settings, ...) lives as one document
// keyed by a stable string. Value is a free-form object so each section can
// evolve its own shape without schema migrations.
const PlatformConfigSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    value: { type: mongoose.Schema.Types.Mixed, default: {} },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  },
  { timestamps: true }
);

module.exports = mongoose.models.PlatformConfig || mongoose.model('PlatformConfig', PlatformConfigSchema);
