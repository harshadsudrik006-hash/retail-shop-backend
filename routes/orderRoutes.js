const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getLastAddress
} = require("../controllers/orderController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// USER
router.post("/", protect, createOrder);
router.get("/my", protect, getMyOrders);
router.get("/last-address", protect, getLastAddress)

// ADMIN
router.get("/", protect, adminOnly, getAllOrders);
router.put("/:orderId", protect, adminOnly, updateOrderStatus);

module.exports = router;
