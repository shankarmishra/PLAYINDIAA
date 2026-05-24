const express = require('express');
const router = express.Router();
const { authenticate: protect, authorize } = require('../middleware/auth.middleware');
const {
  createTournament,
  getTournaments,
  getTournament,
  updateTournament,
  deleteTournament,
  registerTeam,
  updateTeamStatus,
  searchTournaments,
  getMyTournaments
} = require('../controllers/tournament.controller');

// Public routes
router.get('/', getTournaments);
router.get('/search', searchTournaments);

// Protected routes
router.use(protect);

// "Mine" — tournaments the signed-in user organises or plays in
router.get('/my', getMyTournaments);

// Single-tournament route last so it doesn't shadow /search and /my
router.get('/:id', getTournament);

// Tournament organizer and admin routes
router.post('/', authorize(['organizer', 'admin']), createTournament);
router.put('/:id', authorize(['organizer', 'admin']), updateTournament);
router.delete('/:id', authorize(['organizer', 'admin']), deleteTournament);
router.put('/:id/teams/:teamId', authorize(['organizer', 'admin']), updateTeamStatus);

// Team routes
router.post('/:id/register', authorize('captain'), registerTeam);

module.exports = router; 