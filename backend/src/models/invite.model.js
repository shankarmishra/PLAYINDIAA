const mongoose = require('mongoose');

const inviteSchema = new mongoose.Schema({
    from: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    game: {
        type: String,
        default: 'General',
    },
    message: {
        type: String,
        default: 'Let\'s play together!',
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'declined'],
        default: 'pending',
    },
    chatRoom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ChatRoom',
        default: null,
    },
    // Invite expires after 48 hours
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 48 * 60 * 60 * 1000),
    },
}, {
    timestamps: true,
});

// Auto-expire pending invites using TTL index (MongoDB removes doc after expiresAt)
inviteSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0, partialFilterExpression: { status: 'pending' } });

module.exports = mongoose.model('Invite', inviteSchema);
