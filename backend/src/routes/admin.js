const express = require('express');
const router = express.Router();
const {
  checkAdminAccess,
  getDashboard,
  getAllUsers,
  deleteUser,
  updateReservationStatus,
  getAllAgencies
} = require('../controllers/adminController');
const { authenticateToken } = require('../middleware/authMiddleware');


router.use(authenticateToken, checkAdminAccess);

router.get('/dashboard', getDashboard);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.put('/reservations/:id/status', updateReservationStatus);
router.get('/agencies', getAllAgencies);

module.exports = router;
