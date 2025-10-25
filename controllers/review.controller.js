import Product from "../models/product.model.js";

export const deleteReview = async (req, res) => {
  const { productId, reviewId } = req.params;
  const userId = req.user?._id;

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const review = product.reviews.find(
      (rev) => rev._id.toString() === reviewId
    );

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (review.user.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "You can delete only your own review" });
    }

    // Remove review
    product.reviews = product.reviews.filter(
      (rev) => rev._id.toString() !== reviewId
    );

    // Recalculate rating
    const totalRating = product.reviews.reduce((sum, r) => sum + r.rating, 0);
    product.ratings = product.reviews.length
      ? Number((totalRating / product.reviews.length).toFixed(1))
      : 0;

    await product.save();

    res.status(200).json({
      success: true,
      message: "Review deleted",
      ratings: product.ratings,
      reviews: product.reviews,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
