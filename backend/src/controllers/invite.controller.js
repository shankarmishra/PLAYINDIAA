const Invite = require('../models/invite.model');
const ChatRoom = require('../models/chatRoom.model');
const Notification = require('../models/Notification.model');
const User = require('../models/user.model');

/**
 * Internal helper – create a notification without going through HTTP
 */
const createNotificationDirect = async ({ userId, title, message, type, data }) => {
    try {
        const timestamp = Date.now().toString(36);
        const random = Math.random().toString(36).substr(2, 5);
        const notificationId = `NOT-${timestamp}-${random}`.toUpperCase();

        await Notification.create({
            notificationId,
            userId,
            title,
            message,
            type: type || 'system',
            category: 'match',
            priority: 'high',
            data,
            channels: { push: true, email: false, sms: false, whatsapp: false },
        });
    } catch (err) {
        console.error('createNotificationDirect error:', err.message);
    }
};

/**
 * Send a play invite to another player
 * POST /api/invites
 */
exports.sendInvite = async (req, res) => {
    try {
        const { to, game, message } = req.body;
        const from = req.user.id;

        if (!to) {
            return res.status(400).json({ success: false, message: 'Recipient player ID is required' });
        }

        if (to === from) {
            return res.status(400).json({ success: false, message: 'You cannot invite yourself' });
        }

        // Check recipient exists
        const recipient = await User.findById(to).select('name');
        if (!recipient) {
            return res.status(404).json({ success: false, message: 'Player not found' });
        }

        // Check for duplicate pending invite
        const existing = await Invite.findOne({ from, to, status: 'pending' });
        if (existing) {
            return res.status(409).json({ success: false, message: 'You already sent an invite to this player' });
        }

        const sender = await User.findById(from).select('name');

        const invite = await Invite.create({
            from,
            to,
            game: game || 'General',
            message: message || `${sender.name} wants to play ${game || 'sports'} with you!`,
        });

        // Notify recipient
        await createNotificationDirect({
            userId: to,
            title: 'Play Invite',
            message: `${sender.name} invited you to play ${game || 'sports'}!`,
            type: 'invite',
            data: {
                inviteId: invite._id,
                fromName: sender.name,
                fromId: from,
                game: game || 'General',
                customMessage: message,
            },
        });

        res.status(201).json({
            success: true,
            message: 'Invite sent! The player will be notified.',
            data: invite,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * Accept a play invite – creates a 24hr ChatRoom
 * POST /api/invites/:id/accept
 */
exports.acceptInvite = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const invite = await Invite.findById(id).populate('from', 'name').populate('to', 'name');
        if (!invite) {
            return res.status(404).json({ success: false, message: 'Invite not found' });
        }

        // Only the recipient can accept
        if (invite.to._id.toString() !== userId) {
            return res.status(403).json({ success: false, message: 'You cannot accept this invite' });
        }

        if (invite.status !== 'pending') {
            return res.status(400).json({ success: false, message: `Invite already ${invite.status}` });
        }

        if (new Date() > invite.expiresAt) {
            return res.status(400).json({ success: false, message: 'This invite has expired' });
        }

        // Create 24hr chat room
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
        const chatRoom = await ChatRoom.create({
            participants: [invite.from._id, invite.to._id],
            game: invite.game,
            expiresAt,
            isActive: true,
        });

        // Mark invite accepted and attach chatRoom
        invite.status = 'accepted';
        invite.chatRoom = chatRoom._id;
        await invite.save();

        // Notify invite sender
        await createNotificationDirect({
            userId: invite.from._id,
            title: 'Invite Accepted!',
            message: `${invite.to.name} accepted your invite to play ${invite.game}! Chat is now active for 24 hours.`,
            type: 'invite_accepted',
            data: {
                inviteId: invite._id,
                chatRoomId: chatRoom._id,
                game: invite.game,
                expiresAt: expiresAt.toISOString(),
                partnerName: invite.to.name,
                partnerId: invite.to._id,
            },
        });

        res.status(200).json({
            success: true,
            message: 'Invite accepted! Chat room created.',
            data: {
                chatRoomId: chatRoom._id,
                game: invite.game,
                expiresAt: chatRoom.expiresAt,
                partnerName: invite.from.name,
                partnerId: invite.from._id,
            },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * Decline a play invite
 * POST /api/invites/:id/decline
 */
exports.declineInvite = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const invite = await Invite.findById(id).populate('from', 'name').populate('to', 'name');
        if (!invite) {
            return res.status(404).json({ success: false, message: 'Invite not found' });
        }

        if (invite.to._id.toString() !== userId) {
            return res.status(403).json({ success: false, message: 'You cannot decline this invite' });
        }

        if (invite.status !== 'pending') {
            return res.status(400).json({ success: false, message: `Invite already ${invite.status}` });
        }

        invite.status = 'declined';
        await invite.save();

        // Notify sender
        await createNotificationDirect({
            userId: invite.from._id,
            title: 'Invite Declined',
            message: `${invite.to.name} declined your invite to play ${invite.game}.`,
            type: 'invite_declined',
            data: { inviteId: invite._id },
        });

        res.status(200).json({ success: true, message: 'Invite declined.' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * Get pending invites for current user
 * GET /api/invites
 */
exports.getInvites = async (req, res) => {
    try {
        const userId = req.user.id;
        const invites = await Invite.find({ to: userId, status: 'pending' })
            .populate('from', 'name profile preferences')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: invites });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * Get messages in a chat room
 * GET /api/chats/:roomId/messages
 */
exports.getMessages = async (req, res) => {
    try {
        const { roomId } = req.params;
        const userId = req.user.id;

        const room = await ChatRoom.findById(roomId);
        if (!room) {
            return res.status(404).json({ success: false, message: 'Chat room not found' });
        }

        // Only participants can read messages
        const isParticipant = room.participants.some(p => p.toString() === userId);
        if (!isParticipant) {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }

        res.status(200).json({
            success: true,
            data: {
                messages: room.messages,
                expiresAt: room.expiresAt,
                expired: room.expired,
                game: room.game,
                participants: room.participants,
            },
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * Send a message in a chat room
 * POST /api/chats/:roomId/messages
 */
exports.sendMessage = async (req, res) => {
    try {
        const { roomId } = req.params;
        const { text } = req.body;
        const userId = req.user.id;

        if (!text || !text.trim()) {
            return res.status(400).json({ success: false, message: 'Message text is required' });
        }

        const room = await ChatRoom.findById(roomId);
        if (!room) {
            return res.status(404).json({ success: false, message: 'Chat room not found' });
        }

        const isParticipant = room.participants.some(p => p.toString() === userId);
        if (!isParticipant) {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }

        if (new Date() > room.expiresAt) {
            return res.status(400).json({ success: false, message: 'This chat room has expired' });
        }

        const sender = await User.findById(userId).select('name');
        const newMessage = {
            sender: userId,
            senderName: sender?.name || 'Player',
            text: text.trim(),
            createdAt: new Date(),
        };

        room.messages.push(newMessage);
        await room.save();

        const savedMessage = room.messages[room.messages.length - 1];
        res.status(201).json({ success: true, data: savedMessage });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
