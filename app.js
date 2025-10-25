import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import errorHandler from "./middlewares/error.middleware.js";

dotenv.config();

// 🔧 Import DB connection function
import { connectDB } from "./config/db.js";

// ✅ Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
import authRoutes from "./routes/auth.routes.js";
app.use("/api/auth", authRoutes);

import userRoutes from "./routes/user.routes.js";
app.use("/api/users", userRoutes);

import productRoutes from "./routes/product.routes.js";
app.use("/api/products", productRoutes);

import reviewRoutes from "./routes/review.routes.js";
app.use("/api", reviewRoutes);

import orderRoutes from "./routes/order.routes.js";
app.use("/api/orders", orderRoutes);




app.get("/", (req, res) => res.send("StoreFleet API Running"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
});
