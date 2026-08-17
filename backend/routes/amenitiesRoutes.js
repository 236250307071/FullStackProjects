const express = require("express");
const router = express.Router();
const controller = require("../controllers/amenitiesController");
const multer = require("multer");
const upload = multer();

router.get("/", controller.getAmenities);
router.post("/", upload.none(), controller.createAmenity);

module.exports = router;
