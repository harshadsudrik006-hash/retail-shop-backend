const Category = require("../models/Category");

// ADD CATEGORY
const addCategory = async (req, res) => {
  try {
    const { categoryName, description } = req.body;

    const category = await Category.create({
      categoryName,
      description
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET ALL CATEGORIES
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addCategory,
  getCategories
};
