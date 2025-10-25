import express from "express";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import {
  createNewOrder,
  getMyOrders,
} from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", isAuthenticated, createNewOrder);
router.get("/my", isAuthenticated, getMyOrders);

export default router;
