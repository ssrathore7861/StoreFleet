import express from "express";
import {
  isAuthenticated,
  authByUserRole,
} from "../middlewares/auth.middleware.js";

import {
  signup,
  signin,
  updateUserRole,
} from "../controllers/user.controller.js";

const router = express.Router();

// ✅ Auth Routes
router.post("/signup", signup);
router.post("/signin", signin);

// 🔐 Authenticated user info
router.get("/me", isAuthenticated, (req, res) => {
  res.status(200).json({ user: req.user });
});

// 🛡️ Admin-only route
router.get(
  "/admin/dashboard",
  isAuthenticated,
  authByUserRole("admin"),
  (req, res) => {
    res.status(200).json({ message: "Welcome, Admin!" });
  }
);

// 🔄 Admin role update (optional route, requires admin protection in future)
router.put("/:id/role", isAuthenticated, authByUserRole("admin"), updateUserRole);

export default router;
