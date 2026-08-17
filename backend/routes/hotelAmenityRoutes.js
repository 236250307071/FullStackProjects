const express = require("express");
const router = express.Router();
const controller = require("../controllers/hotelAmenityController");

router.post("/hotel-amenity", controller.addHotelAmenity);
router.get("/hotel-amenity-dropdowns", controller.getDropdownData);
router.get("/hotel-amenities-full", controller.getHotelAmenities);

module.exports = router;
