import express from "express";
import { rateLimit } from "express-rate-limit";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    registerUser,
    loginUser,
} from "../controllers/authController.js";

import validate from "../middleware/validate.js";

import {
    registerSchema,
    loginSchema,
} from "../validators/authValidator.js";

const router = express.Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many login attempts. Please try again later.",
    },
});

router.post("/register", validate(registerSchema), registerUser);

router.post(
    "/login",
    loginLimiter,
    validate(loginSchema),
    loginUser
);

router.get("/me", authMiddleware, (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Authentication verified successfully.",
    user: req.user,
  });
});

export default router;