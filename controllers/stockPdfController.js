const Product = require("../models/Product");
const generateStockPDF = require("../utils/stockPdf");

const generateStockPdf = async (req, res) => {
  try {
    // ✅ Fetch ALL products
    const products = await Product.find();

    if (!products || products.length === 0) {
      return res.status(400).json({ message: "No products found" });
    }

    // ✅ Generate PDF with products array
    const filePath = generateStockPDF(products);

    res.status(200).json({
      message: "Stock PDF generated successfully",
      filePath
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateStockPdf };
