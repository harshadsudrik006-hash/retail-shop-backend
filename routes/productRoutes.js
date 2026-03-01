
const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  updateStock,
  deleteProduct,
  generateStockReport,
  getStockHistory
} = require("../controllers/productController");

const upload = require("../middleware/uploadMiddleware");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, adminOnly, upload.single("image"), addProduct);
router.get("/", getProducts);
router.put("/:id/stock", protect, adminOnly, updateStock);
router.delete("/:id", protect, adminOnly, deleteProduct);

router.get("/generate-stock-pdf", protect, adminOnly, generateStockReport);
router.get("/stock-history", protect, adminOnly, getStockHistory);

module.exports = router;