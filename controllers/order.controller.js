import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

// Create a new order
export const createNewOrder = async (req, res) => {
  const { orderItems } = req.body;
  const userId = req.user?._id;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "No items in order" });
  }

  try {
    let total = 0;
    const validatedItems = [];

    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.product}` });
      }

      total += product.price * item.quantity;

      validatedItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    const order = await Order.create({
      user: userId,
      orderItems: validatedItems,
      totalAmount: total,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get orders of the logged-in user
export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user?._id;

    const orders = await Order.find({ user: userId })
      .populate("orderItems.product", "name price");

    res.status(200).json({ success: true, orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
