const express = require('express');
const router = express.Router();
const controller = require('../controllers/hotelRoomController');

router.post('/hotel-room', controller.addHotelRoom);
router.get('/dropdown-data', controller.getDropdownData);

module.exports = router;
