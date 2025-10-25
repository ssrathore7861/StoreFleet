import express from "express";
import { deleteReview } from "../controllers/review.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.delete("/:productId/reviews/:reviewId", isAuthenticated, deleteReview);

export default router;
