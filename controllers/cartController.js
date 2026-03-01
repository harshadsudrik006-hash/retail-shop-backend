const Cart = require("../models/Cart");
const Product = require("../models/Product");

/* ================= ADD TO CART ================= */
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // create new cart
      cart = new Cart({
        userId,
        items: [{
          productId,
          quantity,
          price: product.price
        }]
      });
    } else {
      // 🔥 CHECK IF PRODUCT ALREADY EXISTS
      const existingItem = cart.items.find(
        item => item.productId.toString() === productId
      );

      if (existingItem) {
        // ✅ increase quantity
        existingItem.quantity += quantity;
      } else {
        // add new product
        cart.items.push({
          productId,
          quantity,
          price: product.price
        });
      }
    }

    await cart.save();

    res.status(200).json({
      message: "Item added to cart",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET USER CART ================= */
const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ userId })
      .populate("items.productId", "name price image");

    if (!cart) {
      return res.status(200).json({ items: [] });
    }

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// REMOVE ITEM FROM CART
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();

    res.json({
      message: "Item removed from cart",
      cart
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/// UPDATE CART QUANTITY
const updateCartQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      i => i.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(
        i => i.productId.toString() !== productId
      );
    } else {
      item.quantity = quantity;
    }

    await cart.save();

    // ✅ VERY IMPORTANT — populate again
    const updatedCart = await Cart.findOne({ userId })
      .populate("items.productId", "name price image");

    res.json({
      message: "Cart updated",
      cart: updatedCart
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




module.exports = {
  addToCart,
  getUserCart,
  removeFromCart,
  updateCartQuantity
};

