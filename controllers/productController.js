
const Product = require("../models/Product");
const StockHistory = require("../models/StockHistory");
const generateStockPDF = require("../utils/stockPdf");

/* ================= ADD PRODUCT ================= */
const addProduct = async (req, res) => {
  try {
    const { name, price, stock, categoryId } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const product = await Product.create({
      name,
      price,
      stock,
      categoryId,
      image: req.file.filename
    });

    res.status(201).json(product);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/* ================= GET PRODUCTS ================= */
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= UPDATE STOCK ================= */
const updateStock = async (req, res) => {
  try {
    const { stock } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const oldStock = product.stock;

    product.stock = stock;
    await product.save();

    // ✅ Save history
    await StockHistory.create({
      productId: product._id,
      productName: product.name,
      oldStock: oldStock,
      newStock: stock
    });

    res.json({
      message: "Stock updated successfully",
      product
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DELETE PRODUCT ================= */
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GENERATE FINAL STOCK PDF ================= */
const generateStockReport = async (req, res) => {
  try {
    const products = await Product.find();

    const filePath = generateStockPDF(products);

    res.json({
      message: "Stock PDF generated successfully",
      filePath
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET STOCK HISTORY ================= */
const getStockHistory = async (req, res) => {
  try {
    const history = await StockHistory.find()
      .sort({ updatedAt: -1 });

    res.json(history);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addProduct,
  getProducts,
  updateStock,
  deleteProduct,
  generateStockReport,
  getStockHistory
};
