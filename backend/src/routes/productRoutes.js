const express = require("express");
const {
  getProducts,
  getHomeData,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  createReview,
} = require("../controllers/productController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/home", getHomeData);
router.get("/", getProducts);
router.get("/:slug", getProductBySlug);
router.post("/", protect, admin, createProduct);
router.put("/:id", protect, admin, updateProduct);
router.delete("/:id", protect, admin, deleteProduct);
router.post("/:id/reviews", protect, createReview);

module.exports = router;
