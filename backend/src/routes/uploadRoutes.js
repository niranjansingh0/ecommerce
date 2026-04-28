const express = require("express");
const { uploadImage } = require("../controllers/uploadController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, admin, uploadImage);

module.exports = router;
