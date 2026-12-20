import { Router } from "express";
import { authLimiter } from "../middleware/rateLimit.middleware.js";

import {
  registerController,
  loginController,
  refreshController,
  logoutController
} from "../controllers/auth.controller.js";

import {
  registerSchema,
  loginSchema
} from "../types/auth.schema.js";

import { validate } from "../middleware/validate.middleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post(
  "/register",
  authLimiter,
  validate(registerSchema),
  asyncHandler(registerController)
);

router.post(
  "/login",
  authLimiter,
  validate(loginSchema),
  asyncHandler(loginController)
);

router.post(
  "/refresh",
  asyncHandler(refreshController)
);

router.post(
  "/logout",
  asyncHandler(logoutController)
);

export default router;