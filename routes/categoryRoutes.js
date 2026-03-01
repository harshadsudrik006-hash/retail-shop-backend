const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");

const {
  addCategory,
  getCategories
} = require("../controllers/categoryController");

// ADMIN: add category
router.post("/", protect, adminOnly, addCategory);

// USER: get all categories
router.get("/", getCategories);

module.exports = router;
