const express = require("express");
const {
  getDashboardStats,
  getUsers,
  getOrders,
} = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, admin);
router.get("/stats", getDashboardStats);
router.get("/users", getUsers);
router.get("/orders", getOrders);

module.exports = router;
