const express = require("express");
const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  toggleWishlist,
  syncCart,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.post("/wishlist", protect, toggleWishlist);
router.put("/cart", protect, syncCart);

module.exports = router;
