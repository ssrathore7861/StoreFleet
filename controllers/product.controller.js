import Product from "../models/product.model.js";

export const getAllProducts = async (req, res) => {
  try {
    // Filters
    const keyword = req.query.search
      ? { name: { $regex: req.query.search, $options: "i" } }
      : {};

    const categoryFilter = req.query.category
      ? { category: req.query.category }
      : {};

    const priceFilter = req.query.price
      ? { price: { $lte: Number(req.query.price) } }
      : {};

    // Pagination
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Combine all filters
    const filters = {
      ...keyword,
      ...categoryFilter,
      ...priceFilter,
    };

    const totalProducts = await Product.countDocuments(filters);

    const products = await Product.find(filters)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // Newest first (optional)

    res.status(200).json({
      success: true,
      count: products.length,
      total: totalProducts,
      page,
      pages: Math.ceil(totalProducts / limit),
      products,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
