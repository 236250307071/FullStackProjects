const express = require('express');
const router = express.Router();
const qrController = require('../controllers/qrController');

router.get('/generate', qrController.generate);
router.get('/confirm/:id', qrController.verify);
router.post('/scan/:id', qrController.markScanned); 

module.exports = router;
