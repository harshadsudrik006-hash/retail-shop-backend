const express = require("express");
const router = express.Router();

const {
  addToCart,
  getUserCart,
  removeFromCart,
  updateCartQuantity
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, addToCart);
router.get("/", protect, getUserCart);
router.delete("/:productId", protect, removeFromCart);
router.put("/:productId", protect, updateCartQuantity)

module.exports = router;
