import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  name: String,
  rating: Number,
  comment: String
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"]
  },
  category: {
    type: String,
    required: [true, "Category is required"]
  },
  price: {
    type: Number,
    required: [true, "Price is required"]
  },
  stock: Number,
  ratings: {
    type: Number,
    default: 0
  },
  reviews: [reviewSchema]
});

const Product = mongoose.model("Product", productSchema);
export default Product;
