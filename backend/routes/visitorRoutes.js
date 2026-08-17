const express = require('express');
const router = express.Router();
const controller = require('../controllers/visitorController');

router.post('/visitor', controller.addVisitor);
router.get('/hotels', controller.getHotels);

module.exports = router;
