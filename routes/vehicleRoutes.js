const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');
const auth = require('../middleware/auth');

router.post('/add', auth(['owner']), vehicleController.addVehicle);

module.exports = router;
