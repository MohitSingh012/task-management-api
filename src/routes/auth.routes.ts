import { Router } from "express";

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
  validate(registerSchema),
  asyncHandler(registerController)
);

router.post(
  "/login",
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