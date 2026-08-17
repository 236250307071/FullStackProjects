const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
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

router.get("/", categoryController.getCategories);
router.post("/", upload.single("cat_img"), categoryController.createCategory);
router.put("/:id", upload.single("cat_img"), categoryController.updateCategory); // 🆕

module.exports = router;
