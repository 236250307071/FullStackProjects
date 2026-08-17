const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads')); // in this path has changed for the uploads folder
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

router.post('/', upload.single('img'), (req, res) => {
  const hotelData = {
    ...req.body,
    img: req.file ? req.file.filename : null
  };
  hotelController.createHotelWithImage(hotelData, res);
});
router.get('/hotels', hotelController.fetchHotelsWithRooms);
router.get('/with-rooms', hotelController.fetchHotelsWithRooms);
router.get('/form-data', hotelController.getFormData);
router.get('/', hotelController.getAll);
router.get('/:id', hotelController.getById);
router.put('/:id', hotelController.update);
router.delete('/:id', hotelController.remove);

module.exports = router;
