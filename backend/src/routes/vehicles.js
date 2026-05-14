const express = require('express');
const router = express.Router();
const {
  getAllVehicles,
  getVehicleById,
  getAvailableVehicles,
  createVehicle,
  updateVehicle,
  deleteVehicle
} = require('../controllers/vehicleController');
const { authenticateToken, requireAdmin } = require('../middleware/authMiddleware');

router.get('/', getAllVehicles);
router.get('/available', getAvailableVehicles);
router.get('/:id', getVehicleById);
router.post('/', authenticateToken, requireAdmin, createVehicle);
router.put('/:id', authenticateToken, requireAdmin, updateVehicle);
router.delete('/:id', authenticateToken, requireAdmin, deleteVehicle);

module.exports = router;
