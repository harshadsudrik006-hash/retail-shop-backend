const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generateStockPDF = (products) => {

  const pdfDir = path.join(__dirname, "../pdfs");
  if (!fs.existsSync(pdfDir)) {
    fs.mkdirSync(pdfDir);
  }

  const filePath = path.join(
    pdfDir,
    `stock-report-${Date.now()}.pdf`
  );

  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  // ✅ Title
  doc.fontSize(18).text("Stock Update Report", { align: "center" });
  doc.moveDown();

  // ✅ Table header
  doc.fontSize(12).text("Product Name | Stock");
  doc.moveDown();

  // ✅ Products loop (THIS WAS EMPTY BEFORE)
  products.forEach((p, index) => {
    doc
      .text(`${index + 1}. ${p.name}  |  Stock: ${p.stock}`)
      .moveDown(0.5);
  });

  doc.end();

  return filePath;
};

module.exports = generateStockPDF;
