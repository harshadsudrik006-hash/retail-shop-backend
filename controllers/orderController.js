const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

/* ================= CREATE ORDER ================= */
const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { deliveryAddress } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalAmount = 0;

    for (let item of cart.items) {
      const product = await Product.findById(item.productId);

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: "Not enough stock" });
      }

      product.stock -= item.quantity;
      await product.save();

      totalAmount += item.price * item.quantity;
    }

    const order = new Order({
      userId,
      items: cart.items,
      totalAmount,
      orderStatus: "Placed",
      deliveryAddress   // 👈 IMPORTANT
    });

    await order.save();
    await Cart.deleteOne({ userId });

    res.status(201).json({ message: "Order placed", order });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= USER ORDERS ================= */
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ userId })
      .populate("items.productId", "name price")
      .sort({ orderDate: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= USER: Last Order ================= */
const getLastAddress = async (req, res) => {
  try {
    const userId = req.user.id;

    const lastOrder = await Order.findOne({ userId })
      .sort({ orderDate: -1 });

    if (!lastOrder || !lastOrder.deliveryAddress) {
      return res.json(null);
    }

    res.json(lastOrder.deliveryAddress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= ADMIN: ALL ORDERS ================= */
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .populate("items.productId", "name price image") // ✅ ADD THIS LINE
      .sort({ orderDate: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= ADMIN: UPDATE STATUS ================= */
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.orderStatus = orderStatus;
    await order.save();

    res.status(200).json({
      message: "Order status updated",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  getLastAddress
};
