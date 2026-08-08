const Order = require("../models/Order");

// Place Order
exports.placeOrder = async (req, res) => {
  try {
    const { products, totalAmount } = req.body;

    const order = await Order.create({
      customer: req.user.id,
      products,
      totalAmount,
    });

    res.status(201).json({
      success: true,
      message: "Order Placed Successfully",
      order,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get Logged-in User Orders
exports.getMyOrders = async (req, res) => {
  try {

    const orders = await Order.find({
      customer: req.user.id,
    })
      .populate("products.product")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// Get All Orders (Admin)
exports.getAllOrders = async (req, res) => {
  try {

    const orders = await Order.find()
      .populate("customer")
      .populate("products.product")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

// Update Order Status
exports.updateOrder = async (req, res) => {
  try {

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    res.json({
      success: true,
      message: "Order Updated",
      order,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};