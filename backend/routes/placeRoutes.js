const express = require("express");
const router = express.Router();
const placeController = require("../controllers/placeController");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

router.get("/", placeController.getPlaces);
router.post("/", upload.single("img"), placeController.createPlace);
router.get("/category/:cat_id", placeController.getPlacesByCategory);
router.put("/:id", upload.single("img"), placeController.updatePlace); // 🆕

module.exports = router;
