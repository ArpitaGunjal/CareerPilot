import express from "express";

import {
    signup,
    login,
    getMe,
    logout
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

// Protected route
router.get("/me", protect, getMe);

export default router;