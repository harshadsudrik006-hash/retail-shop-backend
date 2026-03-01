const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
      },
      quantity: Number,
      price: Number
    }
  ],

  totalAmount: {
    type: Number,
    required: true
  },

  orderStatus: {
    type: String,
    default: "Placed"
  },

  orderDate: {
    type: Date,
    default: Date.now
  },

  // ✅ DELIVERY ADDRESS (NEW)
  deliveryAddress: {
    name: String,
    phone: String,
    house: String,
    area: String,
    city: String,
    pincode: String
  }

});

module.exports = mongoose.model("Order", orderSchema);
