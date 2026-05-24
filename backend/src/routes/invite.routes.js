const express = require('express');
const router = express.Router();
const { authenticate: protect } = require('../middleware/auth.middleware');
const inviteController = require('../controllers/invite.controller');

// Invite routes
router.post('/', protect, inviteController.sendInvite);
router.get('/', protect, inviteController.getInvites);
router.post('/:id/accept', protect, inviteController.acceptInvite);
router.post('/:id/decline', protect, inviteController.declineInvite);

// Chat room message routes (scoped under /api/chats)
module.exports = router;
