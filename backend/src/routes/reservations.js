const express = require('express');
const router = express.Router();
const {
  getUserReservations,
  createReservation,
  cancelReservation,
  updateReservation,
  extendReservation,
  getAllReservations
} = require('../controllers/reservationController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

router.get('/all', authenticateToken, requireAdmin, getAllReservations);
router.get('/', authenticateToken, getUserReservations);
router.post('/', authenticateToken, createReservation);
router.put('/:id', authenticateToken, updateReservation);
router.put('/:id/extend', authenticateToken, extendReservation);
router.delete('/:id', authenticateToken, cancelReservation);

module.exports = router;
